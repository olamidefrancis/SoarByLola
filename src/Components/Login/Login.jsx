import "./Login.css";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
} from "firebase/auth";
import { auth, googleProvider } from "../../Config/firebase";

function Field({ id, label, children }) {
  return (
    <div className="lg-field">
      {children}
      <label htmlFor={id}>{label}</label>
      <span className="lg-field-line" />
    </div>
  );
}

function Login() {
  const navigate = useNavigate();

  const [enteredEmail, setEnteredEmail] = useState("");
  const [enteredPassword, setEnteredPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GOOGLE REDIRECT RESULT (phones return here after signing in with Google)
  useEffect(() => {
    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) navigate("/Checkout");
      })
      .catch((err) => {
        console.error("Redirect error:", err);
        setError(`Unable to sign in with Google (${err.code}).`);
      });
  }, [navigate]);

  // EMAIL AND PASSWORD LOGIN
  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");

    if (!enteredEmail.trim() || !enteredPassword) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        enteredEmail.trim(),
        enteredPassword
      );

      navigate("/Checkout");
    } catch (err) {
      console.error("Login error:", err);

      if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/user-not-found"
      ) {
        setError("Invalid email or password.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many attempts. Please wait a moment and try again.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN (redirect on phones, popup on desktop)
  const handleGoogleLogin = async () => {
    setError("");
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    try {
      setLoading(true);

      if (isMobile) {
        await signInWithRedirect(auth, googleProvider);
        return; // the page leaves for Google here
      }

      await signInWithPopup(auth, googleProvider);
      navigate("/Checkout");
    } catch (err) {
      console.error("Google login error:", err);

      if (
        err.code === "auth/popup-blocked" ||
        err.code === "auth/operation-not-supported-in-this-environment"
      ) {
        await signInWithRedirect(auth, googleProvider);
        return;
      }

      if (err.code === "auth/popup-closed-by-user") {
        setError("Google sign-in was cancelled.");
      } else {
        setError(`Unable to sign in with Google (${err.code}).`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="lg">
      <div className="lg-card">
        {/* BRAND PANEL */}
        <aside className="lg-brand">
          <span className="lg-orb lg-orb-1" />
          <span className="lg-orb lg-orb-2" />
          <span className="lg-frame" />

          <div className="lg-brand-inner">
            <p className="lg-logo">SOAR_BY_LOLA</p>

            <div className="lg-brand-copy">
              <p className="lg-kicker">Good to see you</p>
              <h1 className="lg-headline">
                Welcome
                
              </h1>
              <p className="lg-lead">
                Pick up where you left off. Your wishlist and bag are waiting.
              </p>
            </div>

            <div className="lg-new">
              <p>New to SOAR_BY_LOLA?</p>
              <Link to="/Register" className="lg-new-link">
                <span>Create an account</span>
                <i aria-hidden="true">→</i>
              </Link>
            </div>
          </div>
        </aside>

        {/* FORM PANEL */}
        <section className="lg-form-wrap">
          <div className="lg-form-inner">
            <header className="lg-head">
              <p className="lg-eyebrow">Member sign in</p>
              <h2>Sign in</h2>
              <p className="lg-sub">Enter your details to continue.</p>
            </header>

            <form onSubmit={handleSignIn} noValidate>
              <Field id="email" label="Email address">
                <input
                  id="email"
                  type="email"
                  value={enteredEmail}
                  onChange={(e) => setEnteredEmail(e.target.value)}
                  placeholder=" "
                  autoComplete="email"
                />
              </Field>

              <Field id="password" label="Password">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={enteredPassword}
                  onChange={(e) => setEnteredPassword(e.target.value)}
                  placeholder=" "
                  autoComplete="current-password"
                  className="has-toggle"
                />
                <button
                  type="button"
                  className="lg-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </Field>

              <div className="lg-forgot">
                <Link to="/forgot-password">Forgot your password?</Link>
              </div>

              {error && (
                <p className="lg-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" disabled={loading} className="lg-submit">
                <span>{loading ? "Please wait..." : "Sign in"}</span>
              </button>
            </form>

            <div className="lg-divider">
              <span>or</span>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="lg-google"
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.9Z" />
                <path fill="#FF3D00" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2C9.1 39.6 16 44 24 44Z" />
                <path fill="#4CAF50" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8l6.8-5.2Z" />
                <path fill="#1976D2" d="M24 12.4c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.4 29.5 4 24 4 16 4 9.1 8.4 5.8 15.1l6.8 5.2c1.6-4.8 6.1-7.9 11.4-7.9Z" />
              </svg>
              Continue with Google
            </button>

            <p className="lg-secure">Secure sign-in with your Google account</p>

            {/* Shown on small screens, where the brand panel is compact */}
            <p className="lg-register">
              Don&apos;t have an account? <Link to="/Register">Create one</Link>
            </p>

            <p className="lg-copy">SOAR_BY_LOLA © 2026</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;