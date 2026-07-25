export default function SectionHeading({ title, subtitle, center = true }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <h2 className="section-heading">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
