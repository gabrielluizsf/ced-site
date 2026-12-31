export function SectionHeading({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <div className="heading reveal">
      <h2 id={id}>{title}</h2>
      <p>{lead}</p>
    </div>
  );
}
