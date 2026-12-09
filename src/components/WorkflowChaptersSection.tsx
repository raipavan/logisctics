import { WORKFLOW_CHAPTERS } from '../data/logisticsData';

export function WorkflowChaptersSection() {
  return (
    <section className="section workflow" id="workflow" aria-labelledby="workflow-h">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">04 — Workflow</p>
          <div className="section-intro__row">
            <h2 id="workflow-h">How a load moves through the desk.</h2>
            <div className="section-intro__aside">
              <p>
                From the first rate request to the settled invoice, every handoff is visible, timestamped and reversible.
              </p>
            </div>
          </div>
        </div>

        <ol className="workflow-grid">
          {WORKFLOW_CHAPTERS.map((chapter, index) => (
            <li className="workflow-step" key={chapter.title}>
              <figure className="workflow-step__media">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                />
                <span className="workflow-step__num">0{index + 1}</span>
              </figure>
              <h3>{chapter.title.replace(/^\d+\.\s*/, '')}</h3>
              <p>{chapter.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
