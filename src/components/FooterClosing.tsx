export function FooterClosing() {
  return (
    <footer
      className="footer closing footer--statement"
      id="contact"
      aria-labelledby="close-h"
    >
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <p className="eyebrow">08 — Start</p>
            <h2 id="close-h">Run your freight on PlexeusDesk.</h2>
            <p className="t-small muted">We reply within one working day.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="#demo">
            Book a demo
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>

        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top">
                <span className="mark" data-mark="ring" aria-hidden="true" />
                PlexeusDesk
              </a>
              <p className="footer__lede">AI logistics desk for ocean, air and road.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Functions</h3>
              <ul>
                <li>
                  <a href="#functions">Voice brokerage</a>
                </li>
                <li>
                  <a href="#functions">Customs filings</a>
                </li>
                <li>
                  <a href="#functions">Invoice audit</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Desk</h3>
              <ul>
                <li>
                  <a href="#desk">Active queue</a>
                </li>
                <li>
                  <a href="#operations">Multimodal sync</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Workflow</h3>
              <ul>
                <li>
                  <a href="#workflow">Order stages</a>
                </li>
                <li>
                  <a href="#command">Decision logs</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Questions</h3>
              <ul>
                <li>
                  <a href="#questions">Buyer FAQ</a>
                </li>
                <li>
                  <a href="#demo">Book a demo</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__legal">
            <span>
              &copy; 2026 PlexeusDesk
              <span className="footer__legal-links">
                <a href="privacy.html">Privacy</a>
                <a href="terms.html">Terms</a>
              </span>
            </span>
            <div className="socials" />
            <span className="credits">
              Product names and logos are trademarks of their owners.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
