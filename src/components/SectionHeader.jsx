export default function Head({ tag, title, lead, center }) {
  return (
    <div className={`head reveal${center ? ' center' : ''}`}>
      <div className="tag">{tag}</div>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}
