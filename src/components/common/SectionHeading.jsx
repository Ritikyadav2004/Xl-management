function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "",
  light = false,
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-medium ${
            light ? "text-accent" : "text-primary"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-semibold leading-tight sm:text-4xl ${
          light ? "text-white" : "text-text-main"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-white/85" : "text-text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
