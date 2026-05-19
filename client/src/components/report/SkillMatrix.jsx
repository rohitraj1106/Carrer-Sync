/**
 * Renders matched and missing skills.
 * @param {object} props Matrix props.
 * @returns {JSX.Element} Skill matrix.
 */
export function SkillMatrix({ matched = [], missing = [] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="surface p-4">
        <h2 className="text-base font-bold text-ink">Matched Skills</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {matched.length ? matched.map((skill) => (
            <span key={skill} className="rounded-md bg-teal/10 px-2 py-1 text-xs font-semibold text-teal">{skill}</span>
          )) : <p className="text-sm text-ink/60">No matches yet.</p>}
        </div>
      </section>
      <section className="surface p-4">
        <h2 className="text-base font-bold text-ink">Missing Skills</h2>
        <div className="mt-3 grid gap-2">
          {missing.length ? missing.map((item) => (
            <div key={item.skill} className="flex items-center justify-between gap-3 rounded-md border border-ink/10 px-3 py-2">
              <span className="text-sm font-semibold text-ink">{item.skill}</span>
              <span className="rounded-md bg-coral/10 px-2 py-1 text-xs font-bold uppercase text-coral">{item.priority}</span>
            </div>
          )) : <p className="text-sm text-ink/60">No gaps found.</p>}
        </div>
      </section>
    </div>
  );
}
