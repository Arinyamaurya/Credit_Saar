import T from "./T";

export function LessonScreen() {
  return (
    <div className="scr">
      <div className="vid"><i /><span><T>Resume at 4:12</T></span></div>
      <h4><T>Reading a credit report</T></h4>
      <div className="prog"><i style={{ width: "46%" }} /></div>
      <div className="les done"><b><T>How scores are calculated</T></b><span><T>Completed</T></span></div>
      <div className="les now"><b><T>Reading a credit report</T></b><span><T>Watching now</T></span></div>
      <div className="les"><b><T>Disputes and dispute letters</T></b><span><T>Unlocks next</T></span></div>
      <div className="les"><b><T>Negotiating with creditors</T></b><span><T>Locked</T></span></div>
    </div>
  );
}
