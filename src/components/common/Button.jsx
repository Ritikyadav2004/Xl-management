import { Link } from "react-router-dom";

const variantStyles = {
  primary:
    "bg-primary text-white hover:bg-primary-hover focus-visible:outline-primary",
  secondary:
    "border border-border-subtle bg-surface text-text-main hover:bg-accent/50 focus-visible:outline-primary",
  light:
    "bg-surface text-primary hover:bg-accent focus-visible:outline-white",
};

function Button({
  children,
  to,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  onClick,
}) {
  const baseStyles =
    "inline-flex min-h-[48px] items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

  const combined = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={combined}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
