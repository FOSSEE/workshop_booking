import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --gold-dark: #9A7430;
    --navy: #0D1B2A;
    --cream: #FAF8F3;
    --text: #1a1a2e;
    --muted: #6b7280;
    --border: #E5DDD0;
    --teal: #0E7490;
    --teal-light: #E0F2FE;
    --green: #059669;
    --green-light: #D1FAE5;
  }

  body { background: #ffffff; }

  .stats-root {
    min-height: 100vh;
    background: #ffffff;
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
  }

  /* ── Navbar ── */
  .navbar {
    background: var(--navy);
    padding: 0 48px;
    display: flex;
    align-items: center;
    height: 64px;
    gap: 40px;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 16px rgba(0,0,0,0.18);
  }

  .navbar::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light), transparent);
  }

  .nav-brand {
    font-family: 'Playfair Display', serif;
    color: #ffffff;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.01em;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .nav-brand-dot {
    width: 8px;
    height: 8px;
    background: var(--gold);
    border-radius: 50%;
    flex-shrink: 0;
  }

  .nav-links {
    display: flex;
    gap: 4px;
    list-style: none;
  }

  .nav-link {
    padding: 6px 16px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    color: rgba(255,255,255,0.65);
    cursor: pointer;
    transition: color 0.2s, background 0.2s;
    letter-spacing: 0.02em;
    background: none;
    border: none;
    font-family: 'DM Sans', sans-serif;
  }
  .nav-link:hover { color: #fff; background: rgba(255,255,255,0.07); }
  .nav-link.active { color: var(--gold-light); background: rgba(201,168,76,0.1); }

  /* ── Page layout ── */
  .page-content {
    padding: 40px 48px;
    max-width: 1400px;
    margin: 0 auto;
  }

  .page-header {
    margin-bottom: 32px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  }

  .page-header-left {}

  .page-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }
  .eyebrow-line { width: 24px; height: 2px; background: var(--gold); }
  .eyebrow-text {
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold-dark);
    font-weight: 500;
  }

  .page-title {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 700;
    color: var(--navy);
    line-height: 1.1;
  }

  .page-subtitle {
    font-size: 14px;
    color: var(--muted);
    margin-top: 6px;
  }

  .header-actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.04em;
    cursor: pointer;
    border: none;
    transition: transform 0.15s, box-shadow 0.15s, background 0.2s;
    white-space: nowrap;
  }
  .btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,0,0,0.13); }
  .btn:active { transform: translateY(0); }

  .btn-state {
    background: linear-gradient(135deg, var(--teal) 0%, #0a5f75 100%);
    color: #fff;
  }

  .btn-workshop {
    background: linear-gradient(135deg, var(--navy) 0%, #1a2e45 100%);
    color: #fff;
  }
  .btn-workshop:hover { box-shadow: 0 6px 20px rgba(13,27,42,0.25); }

  .btn-view {
    background: linear-gradient(135deg, var(--green) 0%, #047857 100%);
    color: #fff;
  }

  .btn-download {
    background: linear-gradient(135deg, var(--gold-dark) 0%, var(--gold) 100%);
    color: var(--navy);
    font-weight: 600;
  }

  .btn-clear {
    background: #fff;
    color: #ef4444;
    border: 1.5px solid #fecaca;
    font-size: 12px;
    padding: 7px 14px;
  }
  .btn-clear:hover { background: #fef2f2; box-shadow: none; transform: none; }

  /* ── Main 2-column layout ── */
  .stats-layout {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 28px;
    align-items: start;
  }

  /* ── Filter panel ── */
  .filter-panel {
    background: var(--cream);
    border: 1.5px solid var(--border);
    border-radius: 14px;
    padding: 28px;
    position: sticky;
    top: 88px;
  }

  .filter-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1.5px solid var(--border);
  }

  .filter-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 700;
    color: var(--navy);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .filter-title-icon {
    width: 6px;
    height: 20px;
    background: linear-gradient(to bottom, var(--gold), var(--gold-dark));
    border-radius: 3px;
  }

  .filter-field {
    margin-bottom: 18px;
  }

  .filter-label {
    display: block;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--navy);
    margin-bottom: 7px;
    opacity: 0.7;
  }

  .filter-input, .filter-select {
    width: 100%;
    padding: 10px 12px;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: var(--text);
    background: #ffffff;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    appearance: none;
  }
  .filter-input:focus, .filter-select:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }

  .select-wrap {
    position: relative;
  }
  .select-wrap::after {
    content: '▾';
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--gold-dark);
    pointer-events: none;
    font-size: 12px;
  }

  .filter-actions {
    display: flex;
    gap: 10px;
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1.5px solid var(--border);
  }

  /* ── Table panel ── */
  .table-panel {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .table-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  .pagination-info {
    font-size: 13px;
    color: var(--muted);
  }

  .pagination-info strong {
    color: var(--navy);
    font-weight: 600;
  }

  .chart-btns {
    display: flex;
    gap: 10px;
  }

  /* ── Table ── */
  .table-wrap {
    background: #ffffff;
    border: 1.5px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,0.05);
    animation: fadeUp 0.5s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead {
    background: var(--navy);
  }

  thead th {
    padding: 14px 20px;
    text-align: left;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.6);
    border-bottom: 2px solid var(--gold-dark);
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition: color 0.2s;
  }
  thead th:hover { color: var(--gold-light); }

  thead th:first-child {
    width: 60px;
    border-left: 4px solid var(--gold);
  }

  tbody tr {
    border-bottom: 1px solid #f0ebe0;
    transition: background 0.15s;
  }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--cream); }

  tbody td {
    padding: 14px 20px;
    font-size: 13.5px;
    color: var(--text);
    vertical-align: middle;
  }

  tbody td:first-child {
    font-weight: 700;
    color: var(--gold-dark);
    border-left: 4px solid transparent;
    font-size: 13px;
  }

  tbody tr:hover td:first-child {
    border-left-color: var(--gold);
  }

  .td-coordinator { font-weight: 500; }

  .td-institute {
    color: var(--muted);
    font-size: 12.5px;
  }

  .td-instructor { font-weight: 500; }

  .workshop-badge {
    display: inline-block;
    padding: 3px 10px;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 20px;
    font-size: 12px;
    color: var(--gold-dark);
    font-weight: 500;
  }

  .date-badge {
    display: inline-block;
    padding: 4px 10px;
    background: var(--teal-light);
    border-radius: 6px;
    font-size: 12px;
    color: var(--teal);
    font-weight: 500;
    white-space: nowrap;
  }

  /* ── Pagination ── */
  .pagination {
    display: flex;
    align-items: center;
    gap: 6px;
    justify-content: center;
    padding: 20px;
    border-top: 1px solid var(--border);
    background: var(--cream);
  }

  .page-btn {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    border: 1.5px solid var(--border);
    background: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: var(--navy);
    cursor: pointer;
    transition: all 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .page-btn:hover { border-color: var(--gold); color: var(--gold-dark); background: rgba(201,168,76,0.05); }
  .page-btn.active { background: var(--navy); color: #fff; border-color: var(--navy); }

  /* ── Empty state ── */
  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: var(--muted);
  }
  .empty-state-icon { font-size: 48px; margin-bottom: 16px; opacity: 0.5; }
  .empty-state h3 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    color: var(--navy);
    margin-bottom: 8px;
  }
  .empty-state p { font-size: 14px; }

  @media (max-width: 900px) {
    .stats-layout { grid-template-columns: 1fr; }
    .filter-panel { position: static; }
    .page-content { padding: 24px 20px; }
  }
`;

const SAMPLE_DATA = [
  { id: 1, coordinator: "Dr. Priya Nair", institute: "IIT Bombay", instructor: "Prof. Arjun Mehta", workshop: "Python for Science", date: "12 Mar 2025" },
  { id: 2, coordinator: "Ravi Shankar", institute: "NIT Trichy", instructor: "Dr. Sunita Roy", workshop: "Scilab Basics", date: "24 Apr 2025" },
  { id: 3, coordinator: "Anjali Verma", institute: "BITS Pilani", instructor: "Prof. Kiran Das", workshop: "OpenFOAM CFD", date: "08 May 2025" },
  { id: 4, coordinator: "Mohammed Zaid", institute: "IIT Delhi", instructor: "Dr. Nisha Patel", workshop: "R Programming", date: "19 Jun 2025" },
  { id: 5, coordinator: "Sneha Iyer", institute: "VIT Vellore", instructor: "Prof. Arun Kumar", workshop: "DWSIM Process Sim", date: "02 Jul 2025" },
];

const WORKSHOPS = ["----------", "Python for Science", "Scilab Basics", "OpenFOAM CFD", "R Programming", "DWSIM Process Sim"];
const STATES = ["----------", "Maharashtra", "Tamil Nadu", "Rajasthan", "Delhi", "Andhra Pradesh"];

export default function WorkshopStatistics() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [workshop, setWorkshop] = useState("----------");
  const [state, setState] = useState("----------");
  const [sortBy, setSortBy] = useState("Oldest");
  const [currentPage, setCurrentPage] = useState(1);
  const [data] = useState(SAMPLE_DATA);

  const handleClear = () => {
    setFromDate(""); setToDate("");
    setWorkshop("----------"); setState("----------");
    setSortBy("Oldest"); setCurrentPage(1);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="stats-root">

        {/* Navbar */}
        <nav className="navbar">
          <div className="nav-brand">
            <div className="nav-brand-dot" />
            FOSSEE Workshops
          </div>
          <ul className="nav-links">
            <li><button className="nav-link">Home</button></li>
            <li><button className="nav-link active">Workshop Statistics</button></li>
          </ul>
        </nav>

        {/* Page content */}
        <div className="page-content">

          {/* Header */}
          <div className="page-header">
            <div className="page-header-left">
              <div className="page-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">Analytics</span>
              </div>
              <h1 className="page-title">Workshop Statistics</h1>
              <p className="page-subtitle">Browse, filter and export all workshop records.</p>
            </div>
            <div className="header-actions">
              <button className="btn btn-state">📊 State Chart</button>
              <button className="btn btn-workshop">📈 Workshops Chart</button>
            </div>
          </div>

          {/* Main layout */}
          <div className="stats-layout">

            {/* Filters */}
            <aside className="filter-panel">
              <div className="filter-header">
                <div className="filter-title">
                  <div className="filter-title-icon" />
                  Filters
                </div>
                <button className="btn btn-clear" onClick={handleClear}>✕ Clear</button>
              </div>

              <div className="filter-field">
                <label className="filter-label">From Date</label>
                <input className="filter-input" type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
              </div>

              <div className="filter-field">
                <label className="filter-label">To Date</label>
                <input className="filter-input" type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
              </div>

              <div className="filter-field">
                <label className="filter-label">Workshop</label>
                <div className="select-wrap">
                  <select className="filter-select" value={workshop} onChange={e => setWorkshop(e.target.value)}>
                    {WORKSHOPS.map(w => <option key={w}>{w}</option>)}
                  </select>
                </div>
              </div>

              <div className="filter-field">
                <label className="filter-label">State</label>
                <div className="select-wrap">
                  <select className="filter-select" value={state} onChange={e => setState(e.target.value)}>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="filter-field">
                <label className="filter-label">Sort By</label>
                <div className="select-wrap">
                  <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                    <option>Oldest</option>
                    <option>Newest</option>
                    <option>Coordinator</option>
                    <option>Institute</option>
                  </select>
                </div>
              </div>

              <div className="filter-actions">
                <button className="btn btn-view" style={{ flex: 1, justifyContent: "center" }}>👁 View</button>
                <button className="btn btn-download" style={{ flex: 1, justifyContent: "center" }}>⬇ Download</button>
              </div>
            </aside>

            {/* Table panel */}
            <div className="table-panel">
              <div className="table-toolbar">
                <div className="pagination-info">
                  Showing <strong>{data.length}</strong> of <strong>{data.length}</strong> workshops
                </div>
              </div>

              <div className="table-wrap">
                {data.length > 0 ? (
                  <>
                    <table>
                      <thead>
                        <tr>
                          <th>Sr. No.</th>
                          <th>Coordinator Name ↕</th>
                          <th>Institute Name ↕</th>
                          <th>Instructor Name ↕</th>
                          <th>Workshop Name ↕</th>
                          <th>Workshop Date ↕</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((row) => (
                          <tr key={row.id}>
                            <td>{row.id}</td>
                            <td className="td-coordinator">{row.coordinator}</td>
                            <td className="td-institute">{row.institute}</td>
                            <td className="td-instructor">{row.instructor}</td>
                            <td><span className="workshop-badge">{row.workshop}</span></td>
                            <td><span className="date-badge">{row.date}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="pagination">
                      <button className="page-btn">‹</button>
                      {[1, 2, 3].map(p => (
                        <button
                          key={p}
                          className={`page-btn${currentPage === p ? " active" : ""}`}
                          onClick={() => setCurrentPage(p)}
                        >{p}</button>
                      ))}
                      <button className="page-btn">›</button>
                    </div>
                  </>
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <h3>No workshops found</h3>
                    <p>Try adjusting your filters above.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}