import './components.css';

export function SectionHeading({
  overline,
  title,
  subtitle,
  centered = false,
  className = '',
}) {
  return (
    <div className={`section-heading ${centered ? 'centered' : ''} ${className}`}>
      {overline && (
        <p className="overline">
          {overline}
        </p>
      )}
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
