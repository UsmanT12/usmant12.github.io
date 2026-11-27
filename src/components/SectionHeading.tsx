type Props = { eyebrow: string; title: string; description?: string; id: string };

export default function SectionHeading({ eyebrow, title, description, id }: Props) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
