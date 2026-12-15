import T from "./T";

function Checkpoints() {
  return (
    <div className="phone small">
      <div className="scr">
        <h4><T k="c3t">Checkpoints</T></h4>
        <div className="pill"><b>How credit works</b><span>10 questions</span></div>
        <div className="pill"><b>Anatomy of a report</b><span>12 questions</span></div>
        <div className="pill"><b>Mock checkpoint</b><span>Full length</span></div>
        <div className="nav"><span><T k="n_home">Home</T></span><span>Tests</span><span>Lab</span></div>
      </div>
    </div>
  );
}

function CaseLab() {
  return (
    <div className="phone small">
      <div className="scr">
        <h4>Case Lab</h4>
        <div className="pill"><b>Case 1</b><span>Find the errors</span></div>
        <div className="pill"><b>Case 2</b><span>Duplicate accounts</span></div>
        <div className="pill"><b>Case 3</b><span>Wrong status</span></div>
        <div className="nav"><span><T k="n_home">Home</T></span><span>Lab</span></div>
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="phone">
      <div className="scr">
        <h4>Hello, Learner</h4>
        <div className="pill"><span className="live">LIVE</span><b style={{ display: "inline" }}>Anatomy of a report</b><br /><span>Today, 11:00 AM</span></div>
        <div className="pill"><b>Your progress</b><div className="prog"><i style={{ width: "60%" }} /></div><span>Module 4 of 6</span></div>
        <div className="pill"><b>Case Lab</b><span>3 new cases</span></div>
        <div className="nav"><span><T k="n_home">Home</T></span><span>Classes</span><span>Lab</span><span>Profile</span></div>
      </div>
    </div>
  );
}

export default function Phones({ wide = false }: { wide?: boolean }) {
  return wide ? (
    <div className="phones" style={{ padding: "16px 0 28px" }}>
      <CaseLab /><Main /><Checkpoints />
    </div>
  ) : (
    <div className="phones">
      <Checkpoints /><Main />
    </div>
  );
}
