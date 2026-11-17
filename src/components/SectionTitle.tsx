type SectionTitleProps = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionTitle({ id, number, eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="section-title">
      <span className="section-title__number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
        {description ? <p className="section-title__description">{description}</p> : null}
      </div>
    </div>
  );
}
