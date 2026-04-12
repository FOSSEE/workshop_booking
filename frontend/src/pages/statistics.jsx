import { useState, useEffect } from "react";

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
  }

  body { background: #ffffff; }
  .stats-root { min-height: 100vh; background: #ffffff; font-family: 'DM Sans', sans-serif; color: var(--text); }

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
    width: 100%; height: 2px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light), transparent);
  }
  .nav-brand {
    font-family: 'Playfair Display', serif;
    color: #ffffff;
    font-size: 20px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
    text-decoration: none;
  }
  .nav-brand-dot { width: 8px; height: 8px; background: var(--gold); border-radius: 50%; }
  .nav-links { display: flex; gap: 4px; list-style: none; }
  .nav-link {
    padding: 6px 16px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    color: rgba(255,255,255,0.65);
    text-decoration: none;
    transition: color 0.2s, background 0.2s;
  }
  .nav-link:hover { color: #fff; background: rgba(255,255,255,0.07); }
  .nav-link.active { color: var(--gold-light); background: rgba(201,168,76,0.1); }

  .page-content { padding: 40px 48px; max-width: 1400px; margin: 0 auto; }

  .page-header {
    margin-bottom: 32px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  }
  .page-eyebrow { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .eyebrow-line { width: 24px; height: 2px; background: var(--gold); }
  .eyebrow-text { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold-dark); font-weight: 500; }
  .page-title { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; color: var(--navy); line-height: 1.1; }
  .page-subtitle { font-size: 14px; color: var(--muted); margin-top: 6px; }

  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 20px; border-radius: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
    cursor: pointer; border: none;
    transition: transform 0.15s, box-shadow 0.15s;
    white-space: nowrap;
  }
  .btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,0,0,0.13); }
  .btn:active { transform: translateY(0); }
  .btn-view { background: linear-gradient(135deg, var(--green) 0%, #047857 100%); color: #fff; }
  .btn-download { background: linear-gradient(135deg, var(--gold-dark) 0%, var(--gold) 100%); color: var(--navy); font-weight: 600; }
  .btn-clear { background: #fff; color: #ef4444; border: 1.5px solid #fecaca; font-size: 12px; padding: 7px 14px; }
  .btn-clear:hover { background: #fef2f2; box-shadow: none; transform: none; }

  .stats-layout { display: grid; grid-template-columns: 300px 1fr; gap: 28px; align-items: start; }

  .filter-panel {
    background: var(--cream);
    border: 1.5px solid var(--border);
    border-radius: 14px;
    padding: 28px;
    position: sticky;
    top: 88px;
  }
  .filter-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 24px; padding-bottom: 16px;
    border-bottom: 1.5px solid var(--border);
  }
  .filter-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 700; color: var(--navy);
    display: flex; align-items: center; gap: 8px;
  }
  .filter-title-icon {
    width: 6px; height: 20px;
    background: linear-gradient(to bottom, var(--gold), var(--gold-dark));
    border-radius: 3px;
  }
  .filter-field { margin-bottom: 18px; }
  .filter-label {
    display: block; font-size: 11px; font-weight: 500;
    text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--navy); margin-bottom: 7px; opacity: 0.7;
  }
  .filter-input, .filter-select {
    width: 100%; padding: 10px 12px;
    border: 1.5px solid var(--border); border-radius: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    color: var(--text); background: #ffffff;
    outline: none; transition: border-color 0.2s; appearance: none;
  }
  .filter-input:focus, .filter-select:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }
  .select-wrap { position: relative; }
  .select-wrap::after {
    content: '▾'; position: absolute; right: 12px; top: 50%;
    transform: translateY(-50%); color: var(--gold-dark);
    pointer-events: none; font-size: 12px;
  }
  .filter-actions {
    display: flex; gap: 10px;
    margin-top: 24px; padding-top: 20px;
    border-top: 1.5px solid var(--border);
  }

  .table-panel { display: flex; flex-direction: column; gap: 20px; }
  .table-toolbar {
    display: flex; align-items: center;
    justify-content: space-between; flex-wrap: wrap; gap: 12px;
  }
  .pagination-info { font-size: 13px; color: var(--muted); }
  .pagination-info strong { color: var(--navy); font-weight: 600; }

  .table-wrap {
    background: #ffffff;
    border: 1.5px solid var(--border);
    border-radius: 14px; overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,0.05);
    animation: fadeUp 0.5s ease both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  table { width: 100%; border-collapse: collapse; }
  thead { background: var(--navy); }
  thead th {
    padding: 14px 20px; text-align: left;
    font-size: 11px; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase;
    color: rgba(255,255,255,0.6);
    border-bottom: 2px solid var(--gold-dark);
    white-space: nowrap;
  }
  thead th:first-child { width: 60px; border-left: 4px solid var(--gold); }
  tbody tr { border-bottom: 1px solid #f0ebe0; transition: background 0.15s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--cream); }
  tbody td { padding: 14px 20px; font-size: 13.5px; color: var(--text); vertical-align: middle; }
  tbody td:first-child { font-weight: 700; color: var(--gold-dark); border-left: 4px solid transparent; }
  tbody tr:hover td:first-child { border-left-color: var(--gold); }
  .td-muted { color: var(--muted); font-size: 12.5px; }
  .workshop-badge {
    display: inline-block; padding: 3px 10px;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 20px; font-size: 12px;
    color: var(--gold-dark); font-weight: 500;
  }
  .date-badge {
    display: inline-block; padding: 4px 10px;
    background: var(--teal-light); border-radius: 6px;
    font-size: 12px; color: var(--teal);
    font-weight: 500; white-space: nowrap;
  }

  .pagination {
    display: flex; align-items: center; gap: 6px;
    justify-content: center; padding: 20px;
    border-top: 1px solid var(--border); background: var(--cream);
  }
  .page-btn {
    width: 36px; height: 36px; border-radius: 8px;
    border: 1.5px solid var(--border); background: #fff;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    font-weight: 500; color: var(--navy); cursor: pointer;
    transition: all 0.15s; display: flex; align-items: center; justify-content: center;
  }
  .page-btn:hover { border-color: var(--gold); color: var(--gold-dark); }
  .page-btn.active { background: var(--navy); color: #fff; border-color: var(--navy); }

  .loading { text-align: center; padding: 60px; color: var(--muted); font-size: 15px; }
  .empty-state { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-state-icon { font-size: 48px; margin-bottom: 16px; opacity: 0.5; }
  .empty-state h3 { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--navy); margin-bottom: 8px; }
  .empty-state p { font-size: 14px; }

  @media (max-width: 900px) {
    .stats-layout { grid-template-columns: 1fr; }
    .filter-panel { position: static; }
    .page-content { padding: 24px 20px; }
    .navbar { padding: 0 20px; }
  }
`;

export default function WorkshopStatistics() {
  const [fromDate, setFromDate]     = useState("");
  const [toDate, setToDate]         = useState("");
  const [workshop, setWorkshop]     = useState("");
  const [state, setState]           = useState("");
  const [sort, setSort]             = useState("date");
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData]             = useState([]);
  const [total, setTotal]           = useState(0);
  const [loading, setLoading]       = useState(true);
  const [workshopTypes, setWorkshopTypes] = useState([]);
  const [statesList, setStatesList] = useState([]);

  useEffect(() => {
    fetch("/api/workshop-types/")
      .then(r => r.json())
      .then(setWorkshopTypes)
      .catch(() => {});

    fetch("/api/states/")
      .then(r => r.json())
      .then(setStatesList)
      .catch(() => {});

    fetchData({});
  }, []);

  const fetchData = (params) => {
    setLoading(true);
    const query = new URLSearchParams();
    if (params.fromDate)  query.set("from_date",     params.fromDate);
    if (params.toDate)    query.set("to_date",        params.toDate);
    if (params.state)     query.set("state",          params.state);
    if (params.workshop)  query.set("workshop_type",  params.workshop);
    if (params.sort)      query.set("sort",           params.sort);

    fetch(`/api/workshops/?${query.toString()}`)
      .then(r => r.json())
      .then(res => {
        setData(res.workshops || []);
        setTotal(res.total   || 0);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const handleView = () => {
    fetchData({ fromDate, toDate, state, workshop, sort });
    setCurrentPage(1);
  };

  const handleDownload = () => {
    const query = new URLSearchParams();
    if (fromDate) query.set("from_date",    fromDate);
    if (toDate)   query.set("to_date",      toDate);
    if (state)    query.set("state",        state);
    if (workshop) query.set("workshop_type", workshop);
    query.set("download", "true");
    window.location.href = `/statistics/?${query.toString()}`;
  };

  const handleClear = () => {
    setFromDate(""); setToDate("");
    setWorkshop(""); setState(""); setSort("date");
    setCurrentPage(1);
    fetchData({});
  };

  const ITEMS_PER_PAGE = 30;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <>
      <style>{styles}</style>
      <div className="stats-root">

        {/* Navbar */}
        <nav className="navbar">
          <a href="/" className="nav-brand">
            <div className="nav-brand-dot" />
            FOSSEE Workshops
          </a>
          <ul className="nav-links">
            <li><a href="/"              className="nav-link">Home</a></li>
            <li><a href="/statistics/"   className="nav-link active">Statistics</a></li>
            <li><a href="/workshop/login/" className="nav-link">Sign In</a></li>
          </ul>
        </nav>

        <div className="page-content">

          {/* Header */}
          <div className="page-header">
            <div>
              <div className="page-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">Analytics</span>
              </div>
              <h1 className="page-title">Workshop Statistics</h1>
              <p className="page-subtitle">Browse, filter and export all workshop records.</p>
            </div>
          </div>

          {/* Layout */}
          <div className="stats-layout">

            {/* Filter sidebar */}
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
                <input className="filter-input" type="date" value={fromDate}
                  onChange={e => setFromDate(e.target.value)} />
              </div>

              <div className="filter-field">
                <label className="filter-label">To Date</label>
                <input className="filter-input" type="date" value={toDate}
                  onChange={e => setToDate(e.target.value)} />
              </div>

              <div className="filter-field">
                <label className="filter-label">Workshop Type</label>
                <div className="select-wrap">
                  <select className="filter-select" value={workshop}
                    onChange={e => setWorkshop(e.target.value)}>
                    <option value="">All Types</option>
                    {workshopTypes.map(w => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="filter-field">
                <label className="filter-label">State</label>
                <div className="select-wrap">
                  <select className="filter-select" value={state}
                    onChange={e => setState(e.target.value)}>
                    <option value="">All States</option>
                    {statesList.map(s => (
                      <option key={s.code} value={s.code}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="filter-field">
                <label className="filter-label">Sort By</label>
                <div className="select-wrap">
                  <select className="filter-select" value={sort}
                    onChange={e => setSort(e.target.value)}>
                    <option value="date">Date (Oldest)</option>
                    <option value="-date">Date (Newest)</option>
                    <option value="coordinator__first_name">Coordinator</option>
                  </select>
                </div>
              </div>

              <div className="filter-actions">
                <button className="btn btn-view"
                  style={{ flex: 1, justifyContent: "center" }}
                  onClick={handleView}>
                  👁 View
                </button>
                <button className="btn btn-download"
                  style={{ flex: 1, justifyContent: "center" }}
                  onClick={handleDownload}>
                  ⬇ Download
                </button>
              </div>
            </aside>

            {/* Table */}
            <div className="table-panel">
              <div className="table-toolbar">
                <div className="pagination-info">
                  Showing <strong>{data.length}</strong> of <strong>{total}</strong> workshops
                </div>
              </div>

              <div className="table-wrap">
                {loading ? (
                  <div className="loading">⏳ Loading workshops...</div>
                ) : data.length > 0 ? (
                  <>
                    <table>
                      <thead>
                        <tr>
                          <th>Sr. No.</th>
                          <th>Coordinator</th>
                          <th>Institute</th>
                          <th>Instructor</th>
                          <th>Workshop</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map(row => (
                          <tr key={row.id}>
                            <td>{row.id}</td>
                            <td>{row.coordinator}</td>
                            <td className="td-muted">{row.institute}</td>
                            <td>{row.instructor}</td>
                            <td><span className="workshop-badge">{row.workshop}</span></td>
                            <td><span className="date-badge">{row.date}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {totalPages > 1 && (
                      <div className="pagination">
                        <button className="page-btn"
                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>‹</button>
                        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                          <button key={p}
                            className={`page-btn${currentPage === p ? " active" : ""}`}
                            onClick={() => setCurrentPage(p)}>{p}</button>
                        ))}
                        <button className="page-btn"
                          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>›</button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <h3>No workshops found</h3>
                    <p>Try adjusting your filters or date range.</p>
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