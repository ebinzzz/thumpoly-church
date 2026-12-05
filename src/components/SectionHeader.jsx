import Words from './Words.jsx';

export default function Head({ tag, title, lead }) {
  return (
    <div className="head reveal">
      <div className="tag">{tag}</div>
      <Words as="h2" text={title} />
      {lead && <p>{lead}</p>}
    </div>
  );
}
