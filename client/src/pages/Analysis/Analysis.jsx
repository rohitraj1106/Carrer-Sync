import { ClipboardPaste, FileUp, WandSparkles } from "lucide-react";
import { useState } from "react";

import { Button } from "../../components/common/Button.jsx";
import { FormField } from "../../components/common/FormField.jsx";
import { GapChart } from "../../components/report/GapChart.jsx";
import { SkillMatrix } from "../../components/report/SkillMatrix.jsx";
import { apiRequest } from "../../services/api.js";
import { sampleJobDescription, sampleResumeText } from "../../utils/sampleData.js";

/**
 * Resume and job-description analysis workflow.
 * @returns {JSX.Element} Analysis page.
 */
export function Analysis() {
  const [resumeText, setResumeText] = useState(sampleResumeText);
  const [jobDescription, setJobDescription] = useState(sampleJobDescription);
  const [roleName, setRoleName] = useState("Junior Full-stack Developer");
  const [report, setReport] = useState(null);
  const [status, setStatus] = useState("");

  /**
   * Runs upload and analysis requests.
   * @returns {Promise<void>} Completion promise.
   */
  const runAnalysis = async () => {
    setStatus("Analyzing...");
    try {
      const form = new FormData();
      form.append("resume", new File(["placeholder"], "resume.pdf", { type: "application/pdf" }));
      form.append("rawText", resumeText);
      const resumeData = await apiRequest("/resumes/upload", { method: "POST", body: form });
      const analysisData = await apiRequest("/analysis", {
        method: "POST",
        body: JSON.stringify({
          resumeId: resumeData.resume.id,
          jobDescriptionText: jobDescription,
          roleName,
          companyName: "Demo Company",
          seniorityLevel: "junior"
        })
      });
      setReport(analysisData.report);
      localStorage.setItem("careersync_latest_report", JSON.stringify(analysisData.report));
      setStatus("Analysis complete.");
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="surface grid gap-4 p-5">
          <h1 className="flex items-center gap-2 text-xl font-bold text-ink"><FileUp size={20} /> Resume Input</h1>
          <FormField label="Resume text" multiline rows={9} value={resumeText} onChange={(event) => setResumeText(event.target.value)} />
        </div>
        <div className="surface grid gap-4 p-5">
          <h1 className="flex items-center gap-2 text-xl font-bold text-ink"><ClipboardPaste size={20} /> Target Job</h1>
          <FormField label="Role name" value={roleName} onChange={(event) => setRoleName(event.target.value)} />
          <FormField label="Job description" multiline rows={6} value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} />
          <Button icon={WandSparkles} onClick={runAnalysis}>Generate Gap Report</Button>
          {status ? <p className="text-sm font-semibold text-ink/70">{status}</p> : null}
        </div>
      </section>
      {report ? (
        <section className="grid gap-4">
          <div className="surface p-5">
            <p className="text-sm font-semibold text-ink/60">Overall Match</p>
            <p className="text-5xl font-bold text-teal">{report.scores.overallMatch}%</p>
            <GapChart scores={report.scores.categoryScores} />
          </div>
          <SkillMatrix matched={report.matchedSkills} missing={report.missingSkills} />
          <div className="grid gap-4 md:grid-cols-3">
            {report.careerRoadmap.map((phase) => (
              <div key={phase.phase} className="surface p-4">
                <p className="text-sm font-bold text-teal">{phase.label}</p>
                <p className="mt-2 text-sm text-ink/70">{phase.skills.join(", ") || "No skills in this phase."}</p>
                <p className="mt-3 text-xs font-semibold text-ink/50">{phase.estimatedWeeks} week estimate</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
