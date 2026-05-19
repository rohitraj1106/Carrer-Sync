/**
 * Labeled input or textarea field.
 * @param {object} props Field props.
 * @returns {JSX.Element} Form field.
 */
export function FormField({ label, multiline = false, className = "", ...props }) {
  const Control = multiline ? "textarea" : "input";
  return (
    <label className={`grid gap-2 text-sm font-semibold text-ink ${className}`}>
      <span>{label}</span>
      <Control
        className="focus-ring min-h-10 rounded-md border border-ink/15 bg-white px-3 py-2 text-sm font-normal text-ink shadow-sm"
        {...props}
      />
    </label>
  );
}
