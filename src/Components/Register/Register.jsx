import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider } from "../../Config/firebase";
import "./Register.css";

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];

function getStrength(pw) {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw) && /\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function Field({ id, label, children }) {
  return (
    <div className="reg-field">
      {children}
      <label htmlFor={id}>{label}</label>
      <span className="reg-field-line" />
    </div>
  );
}

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const strength = getStrength(password);
  const passwordsMatch = confirmPassword && password === confirmPassword;
  const passwordsDiffer = confirmPassword && password !== confirmPassword;

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      await updateProfile(userCredential.user, {
        displayName: fullName.trim(),
      });

      navigate("/Checkout");
    } catch (err) {
      console.error(err);

      if (err.code === "auth/email-already-in-use") {
        setError("This email address already has an account.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (err.code === "auth/weak-password") {
        setError("Please choose a stronger password.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setError("");

    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
      navigate("/Checkout");
    } catch (err) {
      console.error(err);

      if (err.code === "auth/popup-closed-by-user") {
        setError("Google sign-up was cancelled.");
      } else {
        setError("Unable to sign up with Google. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="reg">
      <div className="reg-card">
        {/* BRAND PANEL */}
        <aside className="reg-brand">
          <span className="reg-orb reg-orb-1" />
          <span className="reg-orb reg-orb-2" />
          <span className="reg-frame" />

          <div className="reg-brand-inner">
            <p className="reg-logo">SOAR_BY_LOLA</p>

            <div className="reg-brand-copy">
              <p className="reg-kicker">The Collection</p>
              <h1 className="reg-headline">
                Your style.
                <br />
                <em>Your story.</em>
              </h1>
              <p className="reg-lead">
                Join the community and step into pieces made to be noticed.
              </p>
            </div>

            <ul className="reg-perks">
              <li>
                <span className="reg-dot" /> Save your favourites to a wishlist
              </li>
              <li>
                <span className="reg-dot" /> Faster, smoother checkout
              </li>
              <li>
                <span className="reg-dot" /> Be first to see new collections
              </li>
            </ul>

            <p className="reg-tagline">Style is a statement</p>
          </div>
        </aside>

        {/* FORM PANEL */}
        <section className="reg-form-wrap">
          <div className="reg-form-inner">
            <header className="reg-head">
              <p className="reg-eyebrow">Welcome to the community</p>
              <h2>Create account</h2>
              <p className="reg-sub">Sign up to discover something special.</p>
            </header>

            <form onSubmit={handleRegister} noValidate>
              <Field id="fullName" label="Full name">
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder=" "
                  autoComplete="name"
                />
              </Field>

              <Field id="email" label="Email address">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder=" "
                  autoComplete="email"
                />
              </Field>

              <Field id="password" label="Password">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder=" "
                  autoComplete="new-password"
                  className="has-toggle"
                />
                <button
                  type="button"
                  className="reg-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide passwords" : "Show passwords"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </Field>

              <div className="reg-strength" aria-live="polite">
                <div className={`reg-bars s${strength}`}>
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <small>
                  {password
                    ? STRENGTH_LABELS[strength] || "Weak"
                    : "Use at least 6 characters"}
                </small>
              </div>

              <Field id="confirmPassword" label="Confirm password">
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder=" "
                  autoComplete="new-password"
                />
              </Field>

              {passwordsMatch && (
                <p className="reg-hint ok">Passwords match</p>
              )}
              {passwordsDiffer && (
                <p className="reg-hint bad">Passwords don&apos;t match yet</p>
              )}

              {error && (
                <p className="reg-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" disabled={loading} className="reg-submit">
                <span>{loading ? "Creating account..." : "Create account"}</span>
              </button>
            </form>

            <div className="reg-divider">
              <span>or</span>
            </div>

            <button
              type="button"
              onClick={handleGoogleRegister}
              disabled={loading}
              className="reg-google"
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 3.05 13.22l7.98 6.19C12.92 13.72 18.02 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.72 7.18l7.68 5.95c4.48-4.14 7.08-10.23 7.08-17.6z" />
                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.12.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.86.92 7.51 2.52 10.78l8.01-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.85l-7.68-5.95c-2.13 1.43-4.84 2.27-8.22 2.27-5.98 0-11.08-4.22-12.97-9.91l-8.01 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              Continue with Google
            </button>

            <p className="reg-login">
              Already have an account? <Link to="/Login">Sign in</Link>
            </p>

            <p className="reg-copy">SOAR_BY_LOLA © 2026</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Register;