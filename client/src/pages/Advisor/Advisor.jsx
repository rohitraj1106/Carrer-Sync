import { SendHorizontal } from "lucide-react";
import { useState } from "react";

import { Button } from "../../components/common/Button.jsx";
import { FormField } from "../../components/common/FormField.jsx";
import { apiRequest } from "../../services/api.js";

/**
 * AI career advisor page.
 * @returns {JSX.Element} Advisor page.
 */
export function Advisor() {
  const storedReport = JSON.parse(localStorage.getItem("careersync_latest_report") || "null");
  const [message, setMessage] = useState("What should I learn first?");
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState(storedReport ? "" : "Run an analysis first so the advisor has report context.");

  /**
   * Sends a message to the advisor API.
   * @returns {Promise<void>} Completion promise.
   */
  const sendMessage = async () => {
    if (!storedReport) return;
    setStatus("Thinking...");
    try {
      const history = messages.map((item) => ({ role: item.role, content: item.content }));
      const data = await apiRequest("/advisor/chat", {
        method: "POST",
        body: JSON.stringify({ reportId: storedReport.id, message, history })
      });
      setMessages([...messages, { role: "user", content: message }, { role: "assistant", content: data.reply }]);
      setMessage("");
      setStatus("");
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="surface min-h-[520px] p-5">
        <h1 className="text-xl font-bold text-ink">AI Career Advisor</h1>
        <div className="mt-5 grid gap-3">
          {messages.length ? messages.map((item, index) => (
            <div key={`${item.role}-${index}`} className={`max-w-2xl rounded-md px-4 py-3 text-sm ${item.role === "user" ? "ml-auto bg-teal text-white" : "bg-ink/5 text-ink"}`}>
              {item.content}
            </div>
          )) : <p className="text-sm text-ink/60">Advisor responses will appear here after your first question.</p>}
        </div>
      </section>
      <aside className="surface grid content-start gap-4 p-5">
        <FormField label="Message" multiline rows={6} value={message} onChange={(event) => setMessage(event.target.value)} />
        <Button icon={SendHorizontal} onClick={sendMessage} disabled={!storedReport || !message.trim()}>Send</Button>
        {status ? <p className="text-sm font-semibold text-ink/70">{status}</p> : null}
        {storedReport ? (
          <div className="rounded-md border border-ink/10 p-3">
            <p className="text-xs font-bold uppercase text-ink/50">Latest report</p>
            <p className="mt-1 text-2xl font-bold text-teal">{storedReport.scores.overallMatch}% match</p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
