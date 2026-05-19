import { LogIn, UserPlus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "../../components/common/Button.jsx";
import { FormField } from "../../components/common/FormField.jsx";
import { apiRequest, setToken } from "../../services/api.js";

/**
 * Authentication page with register and login actions.
 * @returns {JSX.Element} Login page.
 */
export function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("register");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "Demo Student",
    email: "demo@careersync.dev",
    password: "password123",
    targetRole: "Full-stack Developer"
  });

  /**
   * Updates local form state.
   * @param {string} key Field key.
   * @param {string} value Field value.
   * @returns {void}
   */
  const updateForm = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  /**
   * Submits login or registration.
   * @param {Event} event Form submit event.
   * @returns {Promise<void>} Completion promise.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const path = mode === "register" ? "/auth/register" : "/auth/login";
      const body = mode === "register"
        ? { name: form.name, email: form.email, password: form.password, profile: { targetRole: form.targetRole } }
        : { email: form.email, password: form.password };
      const data = await apiRequest(path, { method: "POST", body: JSON.stringify(body) });
      setToken(data.token);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="grid min-h-screen items-center bg-[#f7f8f3] px-4 py-10">
      <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
        <section>
          <p className="text-sm font-bold uppercase tracking-wide text-teal">CareerSync</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Know exactly which skills stand between your resume and your target role.
          </h1>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["Parse resumes", "Score skill gaps", "Plan learning"].map((item) => (
              <div key={item} className="surface p-4 text-sm font-semibold text-ink">{item}</div>
            ))}
          </div>
        </section>
        <form className="surface grid gap-4 p-5" onSubmit={handleSubmit}>
          <div className="flex rounded-md bg-ink/5 p-1">
            <button type="button" className={`flex-1 rounded px-3 py-2 text-sm font-bold ${mode === "register" ? "bg-white text-teal shadow-sm" : "text-ink"}`} onClick={() => setMode("register")}>Register</button>
            <button type="button" className={`flex-1 rounded px-3 py-2 text-sm font-bold ${mode === "login" ? "bg-white text-teal shadow-sm" : "text-ink"}`} onClick={() => setMode("login")}>Login</button>
          </div>
          {mode === "register" ? <FormField label="Name" value={form.name} onChange={(event) => updateForm("name", event.target.value)} /> : null}
          <FormField label="Email" type="email" value={form.email} onChange={(event) => updateForm("email", event.target.value)} />
          <FormField label="Password" type="password" value={form.password} onChange={(event) => updateForm("password", event.target.value)} />
          {mode === "register" ? <FormField label="Target role" value={form.targetRole} onChange={(event) => updateForm("targetRole", event.target.value)} /> : null}
          {error ? <p className="rounded-md bg-coral/10 px-3 py-2 text-sm font-semibold text-coral">{error}</p> : null}
          <Button icon={mode === "register" ? UserPlus : LogIn} type="submit">{mode === "register" ? "Create Account" : "Login"}</Button>
        </form>
      </div>
    </main>
  );
}
