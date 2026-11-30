type Props = { title: string; id: string };

export default function SectionHeading({ title, id }: Props) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
    </div>
  );
}
