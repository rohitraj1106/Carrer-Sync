/**
 * Shared button component.
 * @param {object} props Button props.
 * @returns {JSX.Element} Styled button.
 */
export function Button({ children, icon: Icon, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "bg-teal text-white hover:bg-teal/90",
    secondary: "bg-ink text-white hover:bg-ink/90",
    ghost: "bg-transparent text-ink hover:bg-ink/5"
  };
  return (
    <button
      className={`focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon ? <Icon aria-hidden="true" size={18} /> : null}
      {children}
    </button>
  );
}
