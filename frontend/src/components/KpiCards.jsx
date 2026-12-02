function KpiCards({ total, pending, delivered }) {
  return (
    <section className="kpi-grid" aria-label="Shipment Key Metrics">
      <div className="kpi-card">
        <span className="kpi-label">Total Shipments</span>
        <strong className="kpi-value">{total}</strong>
        <span className="kpi-meta">All tracked parcels</span>
      </div>

      <div className="kpi-card kpi-pending">
        <span className="kpi-label">Pending</span>
        <strong className="kpi-value">{pending}</strong>
        <span className="kpi-meta">Awaiting dispatch / pickup</span>
      </div>

      <div className="kpi-card kpi-delivered">
        <span className="kpi-label">Delivered</span>
        <strong className="kpi-value">{delivered}</strong>
        <span className="kpi-meta">Completed deliveries</span>
      </div>
    </section>
  );
}

export default KpiCards;