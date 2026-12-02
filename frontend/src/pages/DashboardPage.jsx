import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import KpiCards from '../components/KpiCards';
import ShipmentList from '../components/ShipmentList';

function DashboardPage() {
  const navigate = useNavigate();
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [onlyPending, setOnlyPending] = useState(false);

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('swiftbox_user') || 'null');
    } catch {
      return null;
    }
  }, []);

  const fetchShipments = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const { data } = await axiosClient.get('/api/shipments');
      const list = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];
      setShipments(list);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Failed to load shipments from the server.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShipments();
  }, [fetchShipments]);

  // Client-side KPI calculation
  const kpis = useMemo(() => {
    let pending = 0;
    let delivered = 0;
    for (const s of shipments) {
      const normalized = (s.status || '').toLowerCase();
      if (normalized === 'pending') pending += 1;
      if (normalized === 'delivered') delivered += 1;
    }
    return {
      total: shipments.length,
      pending,
      delivered,
    };
  }, [shipments]);

  const visibleShipments = useMemo(() => {
    if (!onlyPending) return shipments;
    return shipments.filter((s) => (s.status || '').toLowerCase() === 'pending');
  }, [shipments, onlyPending]);

  const handleLogout = () => {
    localStorage.removeItem('swiftbox_token');
    localStorage.removeItem('swiftbox_user');
    navigate('/login', { replace: true });
  };

  return (
    <div className="dashboard-container">
      <header className="topbar">
        <div>
          <span className="brand-tag">SWIFTBOX COURIERS</span>
          <h1>Dispatch Operations Dashboard</h1>
          {user && (
            <p className="subtitle">
              Signed in as <strong>{user.name}</strong> ({user.email})
            </p>
          )}
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchShipments}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <KpiCards
        total={kpis.total}
        pending={kpis.pending}
        delivered={kpis.delivered}
      />

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Shipments</h2>
            <p className="muted">
              Showing {visibleShipments.length} of {shipments.length} records
            </p>
          </div>

          <div className="filter-group">
            <button
              type="button"
              className={`btn ${!onlyPending ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setOnlyPending(false)}
            >
              All ({kpis.total})
            </button>
            <button
              type="button"
              className={`btn ${onlyPending ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setOnlyPending(true)}
            >
              Pending ({kpis.pending})
            </button>
          </div>
        </div>

        {loading && (
          <div className="status-box" role="status">
            Loading shipments...
          </div>
        )}

        {!loading && errorMsg && (
          <div className="alert alert-error" role="alert">
            <span>{errorMsg}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={fetchShipments}>
              Retry
            </button>
          </div>
        )}

        {!loading && !errorMsg && (
          <ShipmentList shipments={visibleShipments} onlyPending={onlyPending} />
        )}
      </section>
    </div>
  );
}

export default DashboardPage;