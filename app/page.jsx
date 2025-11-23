export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Neon Cargo</h1>
        <p>
          Cybernetic freight vault rendered with dramatic glass reflections, neon glyphs, and
          luminous treasure.
        </p>
        <div className="icon-scene">
          <div className="icon">
            <div className="container">
              <div className="face face-top" />
              <div className="face face-side" />
              <div className="face face-front">
                <div className="inner-glow" />
                <div className="digits">
                  <span>8</span>
                  <span>6</span>
                  <span>3</span>
                  <span>0</span>
                </div>
                <div className="coin-stack">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
            <div className="floor-glow" />
            <div className="spark spark-1" />
            <div className="spark spark-2" />
            <div className="spark spark-3" />
          </div>
        </div>
      </section>
    </main>
  );
}
