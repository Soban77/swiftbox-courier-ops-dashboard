function ShipmentList({ shipments, onlyPending }) {
  const formatTimestamp = (ts) => {
    if (!ts) return '—';
    const date = new Date(ts);
    return Number.isNaN(date.getTime()) ? String(ts) : date.toLocaleString();
  };

  if (shipments.length === 0) {
    return (
      <div className="empty-state">
        {onlyPending
          ? 'No pending shipments found right now.'
          : 'No shipment records available.'}
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="shipment-table">
        <thead>
          <tr>
            <th>Tracking ID</th>
            <th>Customer</th>
            <th>Delivery Address</th>
            <th>Status</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((item, idx) => {
            const status = (item.status || '').toLowerCase();
            return (
              <tr key={item._id || item.shipmentId || item.id || idx}>
                <td className="mono">{item.shipmentId || item.id || `SHP-${idx + 1}`}</td>
                <td>{item.customer}</td>
                <td>{item.address}</td>
                <td>
                  <span className={`status-badge status-${status}`}>
                    {item.status}
                  </span>
                </td>
                <td className="muted">{formatTimestamp(item.timestamp)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ShipmentList;