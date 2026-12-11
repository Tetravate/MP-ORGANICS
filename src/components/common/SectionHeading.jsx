export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl min-w-0 ${alignment} ${className}`.trim()}>
      {eyebrow ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#78933C]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="heading-section font-semibold text-[#234B2C]">
        {title}
      </h2>
      {description ? (
        <p className="text-lead mt-3 max-w-2xl text-[#252A24]/80">
          {description}
        </p>
      ) : null}
    </div>
  );
}
