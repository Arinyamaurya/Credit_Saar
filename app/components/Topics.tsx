import T from "./T";
import { TOPICS } from "../lib/data";

export default function Topics() {
  return (
    <>
      <ol className="topics">
        {TOPICS.map((g, i) => (
          <li key={g.k}>
            <div className="topic-head"><span aria-hidden="true">{i + 1}</span><h3><T k={g.k}>{g.title}</T></h3></div>
            <ul>{g.items.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
          </li>
        ))}
      </ol>
      <p className="meta"><T>The exact lesson catalogue may evolve as new learning material is added.</T></p>
    </>
  );
}
