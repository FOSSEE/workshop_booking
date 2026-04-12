import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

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
  }

  /* ── Navbar ── */
  .top-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    height: 56px;
    background: var(--navy);
    border-bottom: 1px solid rgba(201,168,76,0.15);
  }

  .nav-brand {
    font-family: 'Playfair Display', serif;
    color: var(--gold-light);
    font-size: 16px;
    letter-spacing: 0.04em;
    text-decoration: none;
    white-space: nowrap;
  }

  .nav-links {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .nav-link {
    color: rgba(255,255,255,0.65);
    text-decoration: none;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    padding: 6px 14px;
    border-radius: 6px;
    transition: color 0.2s, background 0.2s;
    white-space: nowrap;
  }
  .nav-link:hover { color: #fff; background: rgba(255,255,255,0.07); }
  .nav-link.active {
    color: var(--gold-light);
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.2);
  }

  /* hamburger */
  .nav-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
  }
  .nav-toggle span {
    display: block;
    width: 22px; height: 2px;
    background: rgba(255,255,255,0.8);
    border-radius: 2px;
    transition: all 0.3s;
  }

  /* mobile drawer */
  .nav-drawer {
    display: none;
    position: fixed;
    top: 56px; left: 0; right: 0;
    background: var(--navy);
    border-bottom: 1px solid rgba(201,168,76,0.15);
    padding: 12px 20px 20px;
    flex-direction: column;
    gap: 4px;
    z-index: 99;
  }
  .nav-drawer.open { display: flex; }
  .nav-drawer .nav-link { padding: 12px 16px; font-size: 15px; border-radius: 8px; }

  .login-root {
    min-height: 100vh;
    background: #ffffff;
    display: flex;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
    padding-top: 56px;
  }

  .login-panel-left {
    width: 42%;
    background: var(--navy);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px 52px;
    position: relative;
    overflow: hidden;
  }
  .login-panel-left::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 30% 60%, rgba(201,168,76,0.18) 0%, transparent 65%),
                radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.10) 0%, transparent 50%);
  }

  .panel-ornament {
    position: absolute;
    bottom: -60px; right: -60px;
    width: 300px; height: 300px;
    border: 1.5px solid rgba(201,168,76,0.2);
    border-radius: 50%;
  }
  .panel-ornament::before {
    content: '';
    position: absolute; inset: 30px;
    border: 1.5px solid rgba(201,168,76,0.12);
    border-radius: 50%;
  }
  .panel-ornament::after {
    content: '';
    position: absolute; inset: 60px;
    border: 1.5px solid rgba(201,168,76,0.08);
    border-radius: 50%;
  }

  .panel-logo { position: relative; z-index: 1; }
  .panel-logo-badge {
    display: inline-flex; align-items: center; gap: 10px;
    background: rgba(201,168,76,0.12);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 6px; padding: 8px 14px; margin-bottom: 48px;
  }
  .panel-logo-dot { width: 8px; height: 8px; background: var(--gold); border-radius: 50%; }
  .panel-logo-text {
    font-family: 'Playfair Display', serif;
    color: var(--gold); font-size: 13px;
    letter-spacing: 0.15em; text-transform: uppercase;
  }

  .panel-headline { position: relative; z-index: 1; }
  .panel-headline h1 {
    font-family: 'Playfair Display', serif;
    color: #ffffff; font-size: 42px;
    line-height: 1.2; font-weight: 700; margin-bottom: 20px;
  }
  .panel-headline h1 em { font-style: italic; color: var(--gold-light); }
  .panel-headline p {
    color: rgba(255,255,255,0.5);
    font-size: 14px; line-height: 1.7; max-width: 280px;
  }

  .panel-footer { position: relative; z-index: 1; }
  .panel-footer-tag { display: flex; align-items: center; gap: 12px; }
  .panel-footer-line { width: 32px; height: 1px; background: var(--gold); opacity: 0.6; }
  .panel-footer-text {
    color: rgba(255,255,255,0.35);
    font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
  }

  .login-panel-right {
    flex: 1; display: flex; align-items: center;
    justify-content: center; padding: 48px;
    background: #ffffff; position: relative;
  }
  .login-panel-right::before {
    content: '';
    position: absolute; top: 0; left: 0;
    width: 100%; height: 4px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light));
  }

  .corner-deco {
    position: absolute; top: 32px; right: 32px;
    width: 40px; height: 40px;
    border-top: 2px solid var(--gold); border-right: 2px solid var(--gold);
    opacity: 0.4;
  }
  .corner-deco-bl {
    position: absolute; bottom: 32px; left: 32px;
    width: 40px; height: 40px;
    border-bottom: 2px solid var(--gold); border-left: 2px solid var(--gold);
    opacity: 0.4;
  }

  .login-form-container {
    width: 100%; max-width: 400px;
    animation: fadeUp 0.6s ease both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .form-header { margin-bottom: 40px; }
  .form-eyebrow { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .eyebrow-line { width: 24px; height: 2px; background: var(--gold); }
  .eyebrow-text {
    font-size: 11px; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--gold-dark); font-weight: 500;
  }
  .form-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 32px; font-weight: 700; color: var(--text); line-height: 1.2;
  }
  .form-header p { margin-top: 8px; color: var(--muted); font-size: 14px; }

  .error-box {
    background: #fef2f2; border: 1px solid #fecaca;
    border-radius: 8px; padding: 12px 16px;
    margin-bottom: 20px; color: #dc2626; font-size: 13px;
  }

  .field-group { margin-bottom: 22px; }
  .field-label {
    display: block; font-size: 12px; font-weight: 500;
    letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--navy); margin-bottom: 8px;
  }
  .field-input-wrap { position: relative; }
  .field-input {
    width: 100%; padding: 13px 16px 13px 44px;
    border: 1.5px solid var(--border); border-radius: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    color: var(--text); background: var(--cream); outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  }
  .field-input:focus {
    border-color: var(--gold); background: #ffffff;
    box-shadow: 0 0 0 3px rgba(201,168,76,0.12);
  }
  .field-input::placeholder { color: #bbb; }
  .field-icon {
    position: absolute; left: 14px; top: 50%;
    transform: translateY(-50%); color: #c0b090;
    font-size: 16px; pointer-events: none;
  }

  .sign-in-btn {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, var(--navy) 0%, #1a2e45 100%);
    color: #ffffff; border: none; border-radius: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 14px;
    font-weight: 500; letter-spacing: 0.08em; cursor: pointer;
    position: relative; overflow: hidden;
    transition: transform 0.15s, box-shadow 0.15s; margin-top: 8px;
  }
  .sign-in-btn::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, var(--gold-dark) 0%, var(--gold) 100%);
    opacity: 0; transition: opacity 0.25s;
  }
  .sign-in-btn:hover::before { opacity: 1; }
  .sign-in-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(0,0,0,0.18); }
  .sign-in-btn:active { transform: translateY(0); }
  .sign-in-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .sign-in-btn span { position: relative; z-index: 1; }

  .divider { display: flex; align-items: center; gap: 16px; margin: 28px 0; }
  .divider-line { flex: 1; height: 1px; background: var(--border); }
  .divider-text { font-size: 12px; color: #bbb; letter-spacing: 0.06em; }

  .links-row { display: flex; justify-content: space-between; align-items: center; }
  .link-btn {
    background: none; border: none;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    color: var(--gold-dark); cursor: pointer; padding: 0;
    text-decoration: none; position: relative;
    font-weight: 500; transition: color 0.2s;
  }
  .link-btn::after {
    content: ''; position: absolute; bottom: -2px; left: 0;
    width: 0; height: 1px; background: var(--gold); transition: width 0.2s;
  }
  .link-btn:hover { color: var(--gold); }
  .link-btn:hover::after { width: 100%; }

  /* ── Mobile ── */
  @media (max-width: 768px) {
    .top-nav { padding: 0 20px; }
    .nav-links { display: none; }
    .nav-toggle { display: flex; }

    .login-root { flex-direction: column; padding-top: 56px; }
    .login-panel-left { display: none; }

    .login-panel-right { padding: 32px 20px; align-items: flex-start; padding-top: 40px; }
    .login-form-container { max-width: 100%; }
    .form-header h2 { font-size: 26px; }
    .corner-deco, .corner-deco-bl { display: none; }
    .links-row { flex-direction: column; gap: 12px; align-items: flex-start; }
  }

  @media (max-width: 400px) {
    .form-header h2 { font-size: 22px; }
    .field-input { font-size: 16px; } /* prevents iOS zoom */
  }
`;

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    for (const cookie of document.cookie.split(';')) {
      const c = cookie.trim();
      if (c.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(c.slice(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

export default function Index() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const csrfToken = getCookie("csrftoken");
    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);
    formData.append("csrfmiddlewaretoken", csrfToken);

    try {
      const res = await fetch("/workshop/login/", {
        method: "POST",
        headers: { "X-CSRFToken": csrfToken },
        body: formData,
        redirect: "follow",
        credentials: "include",
      });

      if (res.ok && res.url !== window.location.href) {
        window.location.href = res.url;
      } else if (res.url.includes("/login")) {
        setError("Invalid username or password. Please try again.");
      } else {
        window.location.href = "/workshop/";
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>

      {/* Navbar */}
      <nav className="top-nav">
        <a href="/" className="nav-brand">FOSSEE Workshops</a>
        <div className="nav-links">
          <a href="/"                className="nav-link">Home</a>
          <a href="/stats/"          className="nav-link">Statistics</a>
          <a href="/workshop/login/" className="nav-link active">Sign In</a>
        </div>
        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`nav-drawer${menuOpen ? " open" : ""}`}>
        <a href="/"                className="nav-link" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="/stats/"          className="nav-link" onClick={() => setMenuOpen(false)}>Statistics</a>
        <a href="/workshop/login/" className="nav-link active" onClick={() => setMenuOpen(false)}>Sign In</a>
      </div>

      <div className="login-root">
        {/* Left decorative panel */}
        <div className="login-panel-left">
          <div className="panel-ornament" />
          <div className="panel-logo">
            <div className="panel-logo-badge">
              <div className="panel-logo-dot" />
              <span className="panel-logo-text">FOSSEE Workshops</span>
            </div>
          </div>
          <div className="panel-headline">
            <h1>Empowering <em>Open-Source</em> Education</h1>
            <p>A platform for coordinating, managing and tracking hands-on
              workshops across institutions, built by IIT Bombay.</p>
          </div>
          <div className="panel-footer">
            <div className="panel-footer-tag">
              <div className="panel-footer-line" />
              <span className="panel-footer-text">Developed by FOSSEE Group, IIT Bombay</span>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="login-panel-right">
          <div className="corner-deco" />
          <div className="corner-deco-bl" />
          <div className="login-form-container">
            <div className="form-header">
              <div className="form-eyebrow">
                <div className="eyebrow-line" />
                <span className="eyebrow-text">Welcome Back</span>
              </div>
              <h2>Sign in to your account</h2>
              <p>Access your workshop dashboard and statistics.</p>
            </div>

            {error && <div className="error-box">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="field-group">
                <label className="field-label" htmlFor="username">Username</label>
                <div className="field-input-wrap">
                  <span className="field-icon">👤</span>
                  <input id="username" className="field-input" type="text"
                    placeholder="Enter your username" value={username}
                    onChange={e => setUsername(e.target.value)}
                    autoComplete="username" required />
                </div>
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="password">Password</label>
                <div className="field-input-wrap">
                  <span className="field-icon">🔒</span>
                  <input id="password" className="field-input"
                    type={showPass ? "text" : "password"}
                    placeholder="Enter your password" value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="current-password"
                    style={{ paddingRight: 40 }} required />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    style={{ position:"absolute", right:12, top:"50%",
                      transform:"translateY(-50%)", background:"none",
                      border:"none", cursor:"pointer", fontSize:15, color:"#bbb" }}>
                    {showPass ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>
              <button type="submit" className="sign-in-btn" disabled={loading}>
                <span>{loading ? "Signing in..." : "Sign In →"}</span>
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">or</span>
              <div className="divider-line" />
            </div>
            <div className="links-row">
              <a href="/workshop/register/" className="link-btn">New here? Sign up</a>
              <a href="/reset/password_reset/" className="link-btn">Forgot password?</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}