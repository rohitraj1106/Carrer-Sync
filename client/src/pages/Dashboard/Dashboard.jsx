import { ArrowRight, FileText, MessageSquareText, Target } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "../../components/common/Button.jsx";

/**
 * Dashboard landing surface for authenticated users.
 * @returns {JSX.Element} Dashboard page.
 */
export function Dashboard() {
  const metrics = [
    { label: "Resume sources", value: "PDF/DOCX", icon: FileText },
    { label: "Gap engine", value: "Taxonomy v1", icon: Target },
    { label: "Advisor", value: "Context aware", icon: MessageSquareText }
  ];

  return (
    <div className="grid gap-6">
      <section className="grid gap-5 rounded-lg bg-ink px-5 py-8 text-white md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Career readiness workspace</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/75">
            Upload a resume, paste a target job description, and turn the skill gap into a focused learning roadmap.
          </p>
        </div>
        <Link to="/analysis">
          <Button icon={ArrowRight} className="bg-coral hover:bg-coral/90">Start Analysis</Button>
        </Link>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="surface p-5">
            <metric.icon aria-hidden="true" className="text-teal" />
            <p className="mt-4 text-sm font-semibold text-ink/60">{metric.label}</p>
            <p className="text-2xl font-bold text-ink">{metric.value}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
