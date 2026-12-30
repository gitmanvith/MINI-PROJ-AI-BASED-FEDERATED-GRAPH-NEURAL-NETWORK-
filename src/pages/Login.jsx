import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Fingerprint,
  LockKeyhole,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import "./Login.css";

const ACCOUNT_STORAGE_KEY = "prism-local-account";
const HASH_ITERATIONS = 310000;

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt) {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: HASH_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    256,
  );

  return new Uint8Array(hash);
}

function hashesMatch(first, second) {
  if (first.length !== second.length) return false;

  let difference = 0;
  for (let index = 0; index < first.length; index += 1) {
    difference |= first[index] ^ second[index];
  }
  return difference === 0;
}

function Login({ onLogin }) {
  const [mode, setMode] = useState(
    () => (localStorage.getItem(ACCOUNT_STORAGE_KEY) ? "signin" : "create"),
  );
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isCreatingAccount = mode === "create";

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const trimmedUsername = username.trim();
    if (trimmedUsername.length < 3) {
      setError("Choose a username with at least 3 characters.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must be at least 8 characters.");
      return;
    }

    if (isCreatingAccount && password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (!crypto?.subtle) {
        throw new Error("Secure password hashing is unavailable in this browser.");
      }

      const savedAccount = localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (isCreatingAccount) {
        if (savedAccount) {
          changeMode("signin");
          setError("An account already exists in this browser. Sign in instead.");
          return;
        }

        const salt = crypto.getRandomValues(new Uint8Array(16));
        const passwordHash = await hashPassword(password, salt);
        localStorage.setItem(
          ACCOUNT_STORAGE_KEY,
          JSON.stringify({
            username: trimmedUsername,
            salt: bytesToHex(salt),
            passwordHash: bytesToHex(passwordHash),
          }),
        );
        onLogin(trimmedUsername);
        return;
      }

      if (!savedAccount) {
        changeMode("create");
        setError("No account is set up in this browser yet. Create one to continue.");
        return;
      }

      let account;
      try {
        account = JSON.parse(savedAccount);
      } catch {
        throw new Error("The saved account data is invalid. Clear browser storage and set it up again.");
      }

      if (
        !account ||
        typeof account.username !== "string" ||
        typeof account.salt !== "string" ||
        typeof account.passwordHash !== "string" ||
        account.username.toLowerCase() !== trimmedUsername.toLowerCase() ||
        !/^[a-f\d]{32}$/.test(account.salt) ||
        !/^[a-f\d]{64}$/.test(account.passwordHash)
      ) {
        setError("That username or password is not correct.");
        return;
      }

      const salt = Uint8Array.from(
        account.salt.match(/.{2}/g),
        (byte) => Number.parseInt(byte, 16),
      );
      const passwordHash = await hashPassword(password, salt);
      const expectedHash = Uint8Array.from(
        account.passwordHash.match(/.{2}/g),
        (byte) => Number.parseInt(byte, 16),
      );

      if (!hashesMatch(passwordHash, expectedHash)) {
        setError("That username or password is not correct.");
        return;
      }

      onLogin(account.username);
    } catch (submitError) {
      setError(submitError.message || "Could not access this browser's saved account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-showcase" aria-label="PRISM security platform">
        <div className="auth-showcase-top">
          <div className="auth-brand-mark"><ShieldCheck size={23} /></div>
          <span>PRISM<span className="auth-brand-divider">/</span>IDS</span>
        </div>

        <div className="auth-showcase-copy">
          <span className="auth-eyebrow"><span /> FEDERATED SECURITY INTELLIGENCE</span>
          <h1>Clarity across<br />every connection.</h1>
          <p>
            Your network security workspace, bringing signals together while
            keeping sensitive data where it belongs.
          </p>
        </div>

        <div className="auth-network-art" aria-hidden="true">
          <div className="auth-network-orbit orbit-one" />
          <div className="auth-network-orbit orbit-two" />
          <div className="auth-network-center"><ShieldCheck size={32} /></div>
          <span className="network-node node-one" />
          <span className="network-node node-two" />
          <span className="network-node node-three" />
          <span className="network-node node-four" />
          <span className="network-node node-five" />
          <span className="network-line line-one" />
          <span className="network-line line-two" />
          <span className="network-line line-three" />
          <span className="network-line line-four" />
        </div>

        <div className="auth-showcase-footer">
          <span><span className="auth-online-dot" /> LOCAL WORKSPACE</span>
          <span>PRIVACY-FIRST BY DESIGN</span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand">
            <div className="auth-brand-mark"><ShieldCheck size={22} /></div>
            <span>PRISM<span className="auth-brand-divider">/</span>IDS</span>
          </div>

          <div className="auth-heading">
            <div className="auth-heading-icon">
              {isCreatingAccount ? <Fingerprint size={22} /> : <LockKeyhole size={21} />}
            </div>
            <span className="auth-step-label">
              {isCreatingAccount ? "GET STARTED" : "WELCOME BACK"}
            </span>
            <h2>{isCreatingAccount ? "Create your account" : "Sign in to PRISM"}</h2>
            <p>
              {isCreatingAccount
                ? "Set a username and password for this browser."
                : "Enter your credentials to open your workspace."}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="auth-username">Username</label>
            <div className="auth-input-wrap">
              <UserRound size={18} aria-hidden="true" />
              <input
                id="auth-username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Choose a username"
                minLength={3}
                maxLength={32}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </div>

            <div className="auth-password-label">
              <label htmlFor="auth-password">Password</label>
              {!isCreatingAccount && <span>At least 8 characters</span>}
            </div>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} aria-hidden="true" />
              <input
                id="auth-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isCreatingAccount ? "new-password" : "current-password"}
                placeholder={isCreatingAccount ? "Create a password" : "Enter your password"}
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                className="auth-password-toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {isCreatingAccount && (
              <>
                <label htmlFor="auth-confirm-password">Confirm password</label>
                <div className="auth-input-wrap">
                  <LockKeyhole size={18} aria-hidden="true" />
                  <input
                    id="auth-confirm-password"
                    name="confirm-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter your password again"
                    minLength={8}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    required
                  />
                </div>
              </>
            )}

            {error && <p className="auth-error" role="alert">{error}</p>}

            <button className="auth-submit" type="submit" disabled={isSubmitting}>
              <span>
                {isSubmitting
                  ? "Please wait..."
                  : isCreatingAccount
                    ? "Create account"
                    : "Sign in"}
              </span>
              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            {isCreatingAccount ? "Already set up here?" : "New to this browser?"}
            <button
              type="button"
              onClick={() => changeMode(isCreatingAccount ? "signin" : "create")}
            >
              {isCreatingAccount ? "Sign in" : "Create an account"}
            </button>
          </p>

          <div className="auth-local-note">
            <LockKeyhole size={15} />
            <p>
              This account is saved only in this browser. It is not a substitute
              for server-backed authentication.
            </p>
          </div>
        </div>
        <footer className="auth-panel-footer">© 2026 PRISM-IDS <span>·</span> Secure workspace</footer>
      </section>
    </main>
  );
}

export default Login;
