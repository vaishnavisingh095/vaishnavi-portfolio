import { POLAROIDS } from '../data/portfolio';

export function PersonalCorner() {
  return (
    <section id="personal" className="pc" aria-label="Personal Corner">
      <div className="eyebrow">
        <span className="kdot" aria-hidden="true" />
        <span>Personal Corner</span>
      </div>
      <h2 className="display-h2">
        Off the <em>clock.</em>
      </h2>

      <div className="pc-grid">
        <div className="pc-note" aria-label="A note from Vaishnavi">
          <div className="pc-sticker">hi!</div>
          <p className="pc-hand">
            Hey, I’m Vaishnavi! I love building backend &amp; AI systems just as much as I love
            diving into data analytics — from SQL &amp; Power BI dashboards to RFM churn models.
            When I’m off the clock, you’ll find me competing in national hackathons, mentoring
            juniors at NSCC SRMIST, or solving 200+ LeetCode &amp; 5★ SQL challenges.
          </p>
          <div className="pc-sign">— Vaishnavi</div>
        </div>

        <div className="polaroids">
          {POLAROIDS.map((item) => (
            <div
              key={item.caption}
              className="polaroid"
              style={{ transform: `rotate(${item.tilt})` }}
            >
              <div
                className="washi-tape"
                style={{ transform: `translateX(-50%) rotate(${item.tapeTilt})` }}
                aria-hidden="true"
              />
              <div className="polaroid-frame" style={{ background: item.bgTint }}>
                <span className="polaroid-badge">{item.badge}</span>
                <span className="polaroid-sub">{item.subtitle}</span>
              </div>
              <div className="polaroid-cap">{item.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
