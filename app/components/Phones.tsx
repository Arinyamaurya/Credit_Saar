import T from "./T";

export function Lesson() {
  return (
    <div className="phone">
      <div className="scr">
        <div className="vid"><i /><span><T>Resume at 4:12</T></span></div>
        <h4><T>Reading a credit report</T></h4>
        <div className="prog"><i style={{ width: "46%" }} /></div>
        <div className="les done"><b><T>How scores are calculated</T></b><span><T>Completed</T></span></div>
        <div className="les now"><b><T>Reading a credit report</T></b><span><T>Watching now</T></span></div>
        <div className="les"><b><T>Disputes and dispute letters</T></b><span><T>Unlocks next</T></span></div>
        <div className="les"><b><T>Negotiating with creditors</T></b><span><T>Locked</T></span></div>
      </div>
    </div>
  );
}

function Support() {
  return (
    <div className="phone small">
      <div className="scr">
        <h4><T>Help and support</T></h4>
        <p className="msg me"><T>What does “settled” mean on my report?</T></p>
        <p className="msg"><T>Good question. The lesson on late payments and settled accounts covers this.</T></p>
        <p className="msg me"><T>Thank you, I will watch it.</T></p>
        <div className="reply"><T>Write a reply</T></div>
      </div>
    </div>
  );
}

export default function Phones() {
  return (
    <figure className="phones">
      <div><Lesson /><Support /></div>
      <figcaption><T>Illustration of the app, not actual screens.</T></figcaption>
    </figure>
  );
}
