import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --gold-dark: #9A7430;
    --navy: #0D1B2A;
    --cream: #FAF8F3;
    --text: #1a1a2e;
    --muted: #6b7280;
    --border: #E5DDD0;
    --error: #dc2626;
    --success: #059669;
  }

  html, body, #root { font-family: 'DM Sans', sans-serif; background: #fff; }

  .reg-root {
    min-height: 100vh;
    display: flex;
    background: #fff;
  }

  /* ── Left Panel ── */
  .left-panel {
    width: 360px;
    flex-shrink: 0;
    background: var(--navy);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px 44px;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow: hidden;
  }

  .left-panel::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 2px; height: 100%;
    background: linear-gradient(to bottom, transparent, var(--gold), transparent);
    opacity: 0.4;
  }

  .lp-glow {
    position: absolute;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%);
    bottom: -200px; right: -200px;
    pointer-events: none;
  }

  .lp-circle {
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(201,168,76,0.12);
  }
  .lp-c1 { width: 380px; height: 380px; bottom: -100px; right: -100px; }
  .lp-c2 { width: 260px; height: 260px; bottom: -40px;  right: -40px; border-color: rgba(201,168,76,0.08); }

  .brand-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.22);
    border-radius: 100px;
    padding: 8px 18px 8px 10px;
    margin-bottom: 44px;
    position: relative;
    z-index: 2;
  }

  .brand-dot {
    width: 28px; height: 28px;
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
  }

  .brand-name {
    font-family: 'Playfair Display', serif;
    color: var(--gold-light);
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .lp-headline {
    position: relative; z-index: 2;
    flex: 1;
  }

  .lp-headline h1 {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    line-height: 1.22;
    font-weight: 700;
    color: #fff;
    margin-bottom: 18px;
  }

  .lp-headline h1 em {
    font-style: italic;
    color: var(--gold-light);
  }

  .lp-headline p {
    color: rgba(255,255,255,0.42);
    font-size: 13.5px;
    line-height: 1.78;
  }

  /* Steps indicator */
  .steps {
    position: relative; z-index: 2;
    margin-top: 40px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .step {
    display: flex;
    align-items: center;
    gap: 14px;
    opacity: 0.4;
    transition: opacity 0.3s;
  }

  .step.active { opacity: 1; }
  .step.done   { opacity: 0.65; }

  .step-dot {
    width: 28px; height: 28px;
    border-radius: 50%;
    border: 1.5px solid rgba(201,168,76,0.3);
    display: flex; align-items: center; justify-content: center;
    font-size: 11px;
    color: rgba(255,255,255,0.4);
    flex-shrink: 0;
    transition: all 0.3s;
  }

  .step.active .step-dot {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    border-color: var(--gold);
    color: var(--navy);
    font-weight: 700;
  }

  .step.done .step-dot {
    background: rgba(201,168,76,0.15);
    border-color: rgba(201,168,76,0.4);
    color: var(--gold-light);
  }

  .step-label {
    font-size: 12.5px;
    color: rgba(255,255,255,0.5);
    letter-spacing: 0.04em;
  }
  .step.active .step-label { color: #fff; font-weight: 500; }

  .lp-footer {
    position: relative; z-index: 2;
    padding-top: 28px;
    border-top: 1px solid rgba(255,255,255,0.06);
    font-size: 11px;
    color: rgba(255,255,255,0.25);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  /* ── Right form area ── */
  .right-area {
    flex: 1;
    overflow-y: auto;
    padding: 52px 64px 72px;
    position: relative;
    background: #fff;
  }

  .right-area::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light), transparent 75%);
  }

  .deco-tr {
    position: fixed;
    top: 28px; right: 28px;
    width: 34px; height: 34px;
    border-top: 2px solid var(--gold);
    border-right: 2px solid var(--gold);
    opacity: 0.3;
    pointer-events: none;
  }

  .form-wrap {
    max-width: 680px;
    margin: 0 auto;
    animation: fadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Page header */
  .page-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }
  .eyebrow-bar {
    width: 26px; height: 2px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold));
    border-radius: 2px;
  }
  .eyebrow-text {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold-dark);
  }

  .page-title {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 700;
    color: var(--navy);
    margin-bottom: 6px;
  }

  .page-sub {
    font-size: 14px;
    color: var(--muted);
    margin-bottom: 40px;
  }

  /* Section card */
  .section-card {
    background: #fff;
    border: 1.5px solid var(--border);
    border-radius: 14px;
    padding: 28px 32px;
    margin-bottom: 24px;
    position: relative;
    transition: box-shadow 0.2s;
  }

  .section-card:focus-within {
    box-shadow: 0 4px 24px rgba(201,168,76,0.08);
    border-color: rgba(201,168,76,0.35);
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 16px;
    font-weight: 600;
    color: var(--navy);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, var(--border), transparent);
  }

  .section-icon {
    width: 30px; height: 30px;
    background: linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05));
    border: 1px solid rgba(201,168,76,0.25);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
  }

  /* Grid layouts */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px; }
  .grid-title-name { display: grid; grid-template-columns: 160px 1fr 1fr; gap: 18px; }
  .span-2 { grid-column: span 2; }

  /* Field */
  .field { display: flex; flex-direction: column; }

  .field-label {
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--navy);
    opacity: 0.7;
    margin-bottom: 7px;
  }

  .field-label .req {
    color: var(--gold-dark);
    margin-left: 2px;
  }

  .field-hint {
    font-size: 11px;
    color: #b0a898;
    margin-top: 4px;
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
  }

  .field-wrap { position: relative; }

  .field-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 14px;
    pointer-events: none;
    opacity: 0.45;
  }

  .field-input, .field-select {
    width: 100%;
    padding: 12px 14px 12px 40px;
    border: 1.5px solid var(--border);
    border-radius: 9px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13.5px;
    color: var(--text);
    background: var(--cream);
    outline: none;
    transition: all 0.2s;
    appearance: none;
  }

  .field-input.no-icon, .field-select.no-icon {
    padding-left: 14px;
  }

  .field-input:focus, .field-select:focus {
    border-color: var(--gold);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }

  .field-input.err, .field-select.err {
    border-color: var(--error);
    box-shadow: 0 0 0 3px rgba(220,38,38,0.07);
  }

  .field-input::placeholder { color: #c8bfb0; font-size: 13px; }

  .select-wrap { position: relative; }
  .select-wrap::after {
    content: '▾';
    position: absolute;
    right: 13px; top: 50%;
    transform: translateY(-50%);
    color: var(--gold-dark);
    font-size: 12px;
    pointer-events: none;
  }

  .eye-btn {
    position: absolute;
    right: 12px; top: 50%;
    transform: translateY(-50%);
    background: none; border: none;
    cursor: pointer; font-size: 15px;
    opacity: 0.4; padding: 4px;
    transition: opacity 0.2s;
  }
  .eye-btn:hover { opacity: 0.75; }

  .field-error {
    font-size: 11.5px;
    color: var(--error);
    margin-top: 4px;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* Password strength */
  .strength-bar {
    display: flex;
    gap: 4px;
    margin-top: 8px;
  }

  .strength-seg {
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: var(--border);
    transition: background 0.3s;
  }

  .strength-seg.weak   { background: #ef4444; }
  .strength-seg.medium { background: var(--gold); }
  .strength-seg.strong { background: var(--success); }

  .strength-label {
    font-size: 11px;
    color: var(--muted);
    margin-top: 4px;
  }

  /* Radio group */
  .radio-group {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 2px;
  }

  .radio-option {
    display: none;
  }

  .radio-label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border: 1.5px solid var(--border);
    border-radius: 100px;
    font-size: 12.5px;
    color: var(--muted);
    cursor: pointer;
    transition: all 0.2s;
    background: var(--cream);
    user-select: none;
  }

  .radio-option:checked + .radio-label {
    border-color: var(--gold);
    background: rgba(201,168,76,0.08);
    color: var(--gold-dark);
    font-weight: 500;
  }

  /* Checkbox group */
  .checkbox-group {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 2px;
  }

  .checkbox-pill {
    display: none;
  }

  .checkbox-pill-label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border: 1.5px solid var(--border);
    border-radius: 100px;
    font-size: 12.5px;
    color: var(--muted);
    cursor: pointer;
    transition: all 0.2s;
    background: var(--cream);
    user-select: none;
  }

  .checkbox-pill:checked + .checkbox-pill-label {
    border-color: var(--gold);
    background: rgba(201,168,76,0.08);
    color: var(--gold-dark);
    font-weight: 500;
  }

  /* Progress bar */
  .progress-wrap {
    margin-bottom: 32px;
  }

  .progress-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 12px;
    color: var(--muted);
  }

  .progress-track {
    width: 100%;
    height: 4px;
    background: var(--border);
    border-radius: 4px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold));
    border-radius: 4px;
    transition: width 0.4s cubic-bezier(0.22,1,0.36,1);
  }

  /* Submit */
  .submit-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 32px;
    flex-wrap: wrap;
  }

  .signin-link-text {
    font-size: 13.5px;
    color: var(--muted);
  }

  .signin-link {
    color: var(--gold-dark);
    font-weight: 600;
    background: none; border: none;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 13.5px;
    padding: 0; margin-left: 4px;
    transition: color 0.2s;
  }
  .signin-link:hover { color: var(--gold); }

  .submit-btn {
    padding: 14px 40px;
    border: none;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14.5px;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    background: var(--navy);
    color: #fff;
    letter-spacing: 0.04em;
    transition: transform 0.15s, box-shadow 0.2s;
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }

  .submit-btn::before {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    opacity: 0;
    transition: opacity 0.25s;
  }

  .submit-btn:hover::before { opacity: 1; }
  .submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(13,27,42,0.2);
  }
  .submit-btn:active { transform: translateY(0); }
  .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .submit-btn span, .submit-btn .arrow {
    position: relative; z-index: 1;
  }
  .submit-btn .arrow { transition: transform 0.2s; }
  .submit-btn:hover .arrow { transform: translateX(4px); }

  .spinner {
    width: 18px; height: 18px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    position: relative; z-index: 1;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Success */
  .success-box {
    text-align: center;
    padding: 60px 32px;
    animation: fadeUp 0.5s ease both;
  }

  .success-icon {
    width: 72px; height: 72px;
    background: linear-gradient(135deg, #d1fae5, #a7f3d0);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 32px;
    margin: 0 auto 20px;
    border: 2px solid #6ee7b7;
  }

  .success-box h2 {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    color: var(--navy);
    margin-bottom: 10px;
  }

  .success-box p {
    font-size: 14px;
    color: var(--muted);
    max-width: 360px;
    margin: 0 auto;
    line-height: 1.7;
  }

  /* Toast */
  .toast-err {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #fef2f2;
    border: 1px solid #fca5a5;
    border-radius: 10px;
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 13px;
    color: var(--error);
    animation: fadeUp 0.3s ease both;
  }

  @media (max-width: 900px) {
    .left-panel { display: none; }
    .right-area { padding: 36px 24px 60px; }
    .grid-2, .grid-3, .grid-title-name { grid-template-columns: 1fr; }
    .span-2 { grid-column: span 1; }
  }

  @media (max-width: 600px) {
    .right-area { padding: 28px 16px 60px; }
    .section-card { padding: 20px 18px; }
    .submit-btn { width: 100%; justify-content: center; }
    .submit-row { flex-direction: column-reverse; align-items: stretch; text-align: center; }
  }
`;

const TITLES   = ["Prof.", "Dr.", "Shri", "Smt", "Ku", "Mr.", "Mrs.", "Ms."];
const DEPTS    = [
  "Computer Science", "Information Technology", "Civil Engineering",
  "Electrical Engineering", "Mechanical Engineering", "Chemical Engineering",
  "Aerospace Engineering", "Biosciences and BioEngineering",
  "Electronics", "Energy Science and Engineering",
];
const STATES   = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand",
  "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya",
  "Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu",
  "Telangana","Tripura","Uttarakhand","Uttar Pradesh","West Bengal",
  "Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli",
  "Daman and Diu","Delhi","Lakshadweep","Puducherry",
];
const HEARD    = ["FOSSEE website","Google","Social Media","From other College"];

const STEPS = ["Account","Personal","Institute","Finish"];

function getPasswordStrength(p) {
  if (!p) return 0;
  let s = 0;
  if (p.length >= 8)            s++;
  if (/[A-Z]/.test(p))          s++;
  if (/[0-9]/.test(p))          s++;
  if (/[^A-Za-z0-9]/.test(p))   s++;
  return s;
}

export default function Register() {
  const [form, setForm] = useState({
    username: "", email: "", password: "", confirmPassword: "",
    title: "", firstName: "", lastName: "", phone: "",
    institute: "", department: "", location: "", state: "",
    heardAbout: [],
  });
  const [errors, setErrors]     = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [submitErr, setSubmitErr] = useState("");

  const set = (k, v) => {
    setForm(p => ({ ...p, [k]: v }));
    setErrors(p => ({ ...p, [k]: "" }));
  };

  const toggleHeard = (val) => {
    setForm(p => ({
      ...p,
      heardAbout: p.heardAbout.includes(val)
        ? p.heardAbout.filter(h => h !== val)
        : [...p.heardAbout, val],
    }));
  };

  // Calculate progress
  const fields = [
    "username","email","password","confirmPassword",
    "title","firstName","lastName","phone",
    "institute","department","location","state",
  ];
  const filled = fields.filter(f => form[f]).length;
  const progress = Math.round((filled / fields.length) * 100);

  // Which step are we showing (for left panel highlight)
  const currentStep =
    !form.username && !form.email ? 0
    : !form.firstName ? 1
    : !form.institute ? 2
    : 3;

  const validate = () => {
    const e = {};
    if (!form.username.trim())              e.username = "Username is required";
    else if (!/^[\w.]+$/.test(form.username)) e.username = "Letters, digits, period and underscore only";
    if (!form.email.trim())                 e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password)                     e.password = "Password is required";
    else if (form.password.length < 6)      e.password = "At least 6 characters";
    if (!form.confirmPassword)              e.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    if (!form.title)                        e.title = "Please select a title";
    if (!form.firstName.trim())             e.firstName = "First name is required";
    if (!form.lastName.trim())              e.lastName = "Last name is required";
    if (!form.phone.trim())                 e.phone = "Phone number is required";
    else if (!/^\d{10,15}$/.test(form.phone.replace(/\s/g,""))) e.phone = "Enter a valid phone number";
    if (!form.institute.trim())             e.institute = "Institute name is required";
    if (!form.department)                   e.department = "Please select a department";
    if (!form.location.trim())              e.location = "Location is required";
    if (!form.state)                        e.state = "Please select a state";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setSubmitErr("Please fix the errors above before submitting.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSubmitErr("");
    setLoading(true);
    // Replace with your API call:
    // await api.post('/register/', form);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSuccess(true);
  };

  const strength = getPasswordStrength(form.password);
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthClasses = ["", "weak", "medium", "medium", "strong"];

  if (success) {
    return (
      <>
        <style>{styles}</style>
        <div className="reg-root">
          <div className="left-panel">
            <div className="lp-glow" /><div className="lp-circle lp-c1" /><div className="lp-circle lp-c2" />
            <div style={{position:"relative",zIndex:2}}>
              <div className="brand-pill"><div className="brand-dot">🎓</div><span className="brand-name">FOSSEE Workshops</span></div>
            </div>
            <div className="lp-headline" style={{position:"relative",zIndex:2}}>
              <h1>You're all set <em>to teach!</em></h1>
            </div>
            <div className="lp-footer" style={{position:"relative",zIndex:2}}>Developed by FOSSEE Group · IIT Bombay</div>
          </div>
          <div className="right-area" style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div className="success-box">
              <div className="success-icon">✅</div>
              <h2>Registration Successful!</h2>
              <p>Your coordinator account has been created. Please check your email to verify your account before signing in.</p>
              <button onClick={() => setSuccess(false)} className="submit-btn" style={{margin:"28px auto 0",justifyContent:"center"}}>
                <span>Go to Sign In</span> <span className="arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="reg-root">

        {/* ── Left Panel ── */}
        <div className="left-panel">
          <div className="lp-glow" /><div className="lp-circle lp-c1" /><div className="lp-circle lp-c2" />
          <div style={{position:"relative",zIndex:2}}>
            <div className="brand-pill">
              <div className="brand-dot">🎓</div>
              <span className="brand-name">FOSSEE Workshops</span>
            </div>
            <div className="lp-headline">
              <h1>Become a <em>Workshop Coordinator</em></h1>
              <p>Join hundreds of educators organizing open-source workshops across India's top institutions.</p>
            </div>
          </div>

          <div className="steps" style={{position:"relative",zIndex:2}}>
            {STEPS.map((s, i) => (
              <div key={s} className={`step${i === currentStep ? " active" : i < currentStep ? " done" : ""}`}>
                <div className="step-dot">{i < currentStep ? "✓" : i + 1}</div>
                <span className="step-label">{s}</span>
              </div>
            ))}
          </div>

          <div className="lp-footer" style={{position:"relative",zIndex:2}}>
            Developed by FOSSEE Group · IIT Bombay
          </div>
        </div>

        {/* ── Right Area ── */}
        <div className="right-area">
          <div className="deco-tr" />
          <div className="form-wrap">

            <div className="page-eyebrow">
              <div className="eyebrow-bar" />
              <span className="eyebrow-text">New Account</span>
            </div>
            <h1 className="page-title">Coordinator Registration</h1>
            <p className="page-sub">Fill in all required fields to create your account.</p>

            {/* Progress */}
            <div className="progress-wrap">
              <div className="progress-header">
                <span>Profile completion</span>
                <span style={{color: progress === 100 ? "var(--success)" : "var(--gold-dark)", fontWeight:600}}>{progress}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{width: `${progress}%`}} />
              </div>
            </div>

            {submitErr && (
              <div className="toast-err">⚠ {submitErr}</div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              {/* ── Section 1: Account ── */}
              <div className="section-card">
                <div className="section-title">
                  <div className="section-icon">🔐</div>
                  Account Credentials
                </div>

                <div className="grid-2">
                  {/* Username */}
                  <div className="field">
                    <label className="field-label">Username <span className="req">*</span>
                      <span className="field-hint">Letters, digits, . and _ only</span>
                    </label>
                    <div className="field-wrap">
                      <span className="field-icon">👤</span>
                      <input
                        className={`field-input${errors.username ? " err" : ""}`}
                        type="text"
                        placeholder="e.g. john_doe"
                        value={form.username}
                        onChange={e => set("username", e.target.value)}
                        autoComplete="username"
                      />
                    </div>
                    {errors.username && <div className="field-error">⚠ {errors.username}</div>}
                  </div>

                  {/* Email */}
                  <div className="field">
                    <label className="field-label">Email <span className="req">*</span></label>
                    <div className="field-wrap">
                      <span className="field-icon">✉️</span>
                      <input
                        className={`field-input${errors.email ? " err" : ""}`}
                        type="email"
                        placeholder="you@institute.ac.in"
                        value={form.email}
                        onChange={e => set("email", e.target.value)}
                        autoComplete="email"
                      />
                    </div>
                    {errors.email && <div className="field-error">⚠ {errors.email}</div>}
                  </div>

                  {/* Password */}
                  <div className="field">
                    <label className="field-label">Password <span className="req">*</span></label>
                    <div className="field-wrap">
                      <span className="field-icon">🔒</span>
                      <input
                        className={`field-input${errors.password ? " err" : ""}`}
                        type={showPass ? "text" : "password"}
                        placeholder="Min. 6 characters"
                        value={form.password}
                        onChange={e => set("password", e.target.value)}
                        style={{paddingRight:44}}
                        autoComplete="new-password"
                      />
                      <button type="button" className="eye-btn" onClick={() => setShowPass(v=>!v)}>
                        {showPass ? "🙈" : "👁️"}
                      </button>
                    </div>
                    {form.password && (
                      <>
                        <div className="strength-bar">
                          {[1,2,3,4].map(i => (
                            <div key={i} className={`strength-seg${strength >= i ? " " + strengthClasses[strength] : ""}`} />
                          ))}
                        </div>
                        <div className="strength-label">Strength: {strengthLabels[strength]}</div>
                      </>
                    )}
                    {errors.password && <div className="field-error">⚠ {errors.password}</div>}
                  </div>

                  {/* Confirm Password */}
                  <div className="field">
                    <label className="field-label">Confirm Password <span className="req">*</span></label>
                    <div className="field-wrap">
                      <span className="field-icon">🔒</span>
                      <input
                        className={`field-input${errors.confirmPassword ? " err" : ""}`}
                        type={showConf ? "text" : "password"}
                        placeholder="Re-enter password"
                        value={form.confirmPassword}
                        onChange={e => set("confirmPassword", e.target.value)}
                        style={{paddingRight:44}}
                        autoComplete="new-password"
                      />
                      <button type="button" className="eye-btn" onClick={() => setShowConf(v=>!v)}>
                        {showConf ? "🙈" : "👁️"}
                      </button>
                    </div>
                    {errors.confirmPassword && <div className="field-error">⚠ {errors.confirmPassword}</div>}
                  </div>
                </div>
              </div>

              {/* ── Section 2: Personal Info ── */}
              <div className="section-card">
                <div className="section-title">
                  <div className="section-icon">👤</div>
                  Personal Information
                </div>

                {/* Title */}
                <div className="field" style={{marginBottom:18}}>
                  <label className="field-label">Title <span className="req">*</span></label>
                  <div className="radio-group">
                    {TITLES.map(t => (
                      <span key={t}>
                        <input
                          type="radio"
                          className="radio-option"
                          id={`title-${t}`}
                          name="title"
                          value={t}
                          checked={form.title === t}
                          onChange={() => set("title", t)}
                        />
                        <label className="radio-label" htmlFor={`title-${t}`}>{t}</label>
                      </span>
                    ))}
                  </div>
                  {errors.title && <div className="field-error">⚠ {errors.title}</div>}
                </div>

                <div className="grid-2">
                  {/* First name */}
                  <div className="field">
                    <label className="field-label">First Name <span className="req">*</span></label>
                    <div className="field-wrap">
                      <span className="field-icon">✏️</span>
                      <input
                        className={`field-input${errors.firstName ? " err" : ""}`}
                        type="text"
                        placeholder="First name"
                        value={form.firstName}
                        onChange={e => set("firstName", e.target.value)}
                      />
                    </div>
                    {errors.firstName && <div className="field-error">⚠ {errors.firstName}</div>}
                  </div>

                  {/* Last name */}
                  <div className="field">
                    <label className="field-label">Last Name <span className="req">*</span></label>
                    <div className="field-wrap">
                      <span className="field-icon">✏️</span>
                      <input
                        className={`field-input${errors.lastName ? " err" : ""}`}
                        type="text"
                        placeholder="Last name"
                        value={form.lastName}
                        onChange={e => set("lastName", e.target.value)}
                      />
                    </div>
                    {errors.lastName && <div className="field-error">⚠ {errors.lastName}</div>}
                  </div>

                  {/* Phone */}
                  <div className="field span-2">
                    <label className="field-label">Phone Number <span className="req">*</span></label>
                    <div className="field-wrap">
                      <span className="field-icon">📱</span>
                      <input
                        className={`field-input${errors.phone ? " err" : ""}`}
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={e => set("phone", e.target.value)}
                      />
                    </div>
                    {errors.phone && <div className="field-error">⚠ {errors.phone}</div>}
                  </div>
                </div>
              </div>

              {/* ── Section 3: Institute ── */}
              <div className="section-card">
                <div className="section-title">
                  <div className="section-icon">🏛️</div>
                  Institute & Location
                </div>

                <div className="grid-2">
                  {/* Institute */}
                  <div className="field span-2">
                    <label className="field-label">Institute / Organisation <span className="req">*</span>
                      <span className="field-hint">Please write the full name</span>
                    </label>
                    <div className="field-wrap">
                      <span className="field-icon">🏫</span>
                      <input
                        className={`field-input${errors.institute ? " err" : ""}`}
                        type="text"
                        placeholder="e.g. Indian Institute of Technology Bombay"
                        value={form.institute}
                        onChange={e => set("institute", e.target.value)}
                      />
                    </div>
                    {errors.institute && <div className="field-error">⚠ {errors.institute}</div>}
                  </div>

                  {/* Department */}
                  <div className="field span-2">
                    <label className="field-label">Department <span className="req">*</span>
                      <span className="field-hint">Department you work/study in</span>
                    </label>
                    <div className="select-wrap">
                      <select
                        className={`field-select no-icon${errors.department ? " err" : ""}`}
                        value={form.department}
                        onChange={e => set("department", e.target.value)}
                      >
                        <option value="">-- Select Department --</option>
                        {DEPTS.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    {errors.department && <div className="field-error">⚠ {errors.department}</div>}
                  </div>

                  {/* Location */}
                  <div className="field">
                    <label className="field-label">Location <span className="req">*</span>
                      <span className="field-hint">Place / City</span>
                    </label>
                    <div className="field-wrap">
                      <span className="field-icon">📍</span>
                      <input
                        className={`field-input${errors.location ? " err" : ""}`}
                        type="text"
                        placeholder="e.g. Mumbai"
                        value={form.location}
                        onChange={e => set("location", e.target.value)}
                      />
                    </div>
                    {errors.location && <div className="field-error">⚠ {errors.location}</div>}
                  </div>

                  {/* State */}
                  <div className="field">
                    <label className="field-label">State <span className="req">*</span></label>
                    <div className="select-wrap">
                      <select
                        className={`field-select no-icon${errors.state ? " err" : ""}`}
                        value={form.state}
                        onChange={e => set("state", e.target.value)}
                      >
                        <option value="">---------</option>
                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    {errors.state && <div className="field-error">⚠ {errors.state}</div>}
                  </div>
                </div>
              </div>

              {/* ── Section 4: How did you hear ── */}
              <div className="section-card">
                <div className="section-title">
                  <div className="section-icon">📣</div>
                  How Did You Hear About Us?
                </div>
                <div className="checkbox-group">
                  {HEARD.map(h => (
                    <span key={h}>
                      <input
                        type="checkbox"
                        className="checkbox-pill"
                        id={`heard-${h}`}
                        checked={form.heardAbout.includes(h)}
                        onChange={() => toggleHeard(h)}
                      />
                      <label className="checkbox-pill-label" htmlFor={`heard-${h}`}>
                        {form.heardAbout.includes(h) ? "✓ " : ""}{h}
                      </label>
                    </span>
                  ))}
                </div>
              </div>

              {/* ── Submit ── */}
              <div className="submit-row">
                <div className="signin-link-text">
                  Already have an account?
                  <button type="button" className="signin-link">Sign in</button>
                </div>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading
                    ? <div className="spinner" />
                    : <><span>Create Account</span><span className="arrow">→</span></>
                  }
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}