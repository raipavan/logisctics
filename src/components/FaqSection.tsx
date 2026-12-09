import { FAQ_ITEMS } from '../data/logisticsData';

export function FaqSection() {
  return (
    <section className="section questions" id="questions" aria-labelledby="questions-h">
      <div className="wrap">
        <div className="questions__grid">
          <div className="questions__intro">
            <p className="eyebrow">06 — Questions</p>
            <h2 id="questions-h">Answers before you book.</h2>
            <p>
              How PlexeusDesk operates your dispatch, brokerage, customs and freight billing under configurable limits.
            </p>
            <a className="link" href="#demo">
              Ask about your lanes
            </a>
          </div>

          <div className="faq">
            {FAQ_ITEMS.map((item, index) => (
              <div className="faq__item" key={item.question}>
                <span className="faq__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
