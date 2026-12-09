export function Navbar() {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href="#top">
          <span className="mark" data-mark="ring" aria-hidden="true" />
          PlexeusDesk
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#functions">
              Functions{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Transport</p>
                  <a href="#functions">
                    Carrier voice calls<span>Negotiates spot rates by phone</span>
                  </a>
                  <a href="#operations">
                    Multimodal routing<span>Ocean, air and road load splits</span>
                  </a>
                  <a href="#desk">
                    Live dispatch desk<span>Every load tracked in one queue</span>
                  </a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Back office</p>
                  <a href="#functions">
                    Customs and BOL<span>Checks HS codes and files ISF</span>
                  </a>
                  <a href="#workflow">
                    Yard and docks<span>Schedules doors around vessel ETAs</span>
                  </a>
                  <a href="#functions">
                    Freight audit<span>Matches invoices to GPS POD</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#desk">
              Desk
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#operations">
              Operations
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#workflow">
              Workflow
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#questions">
              Questions
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#demo">
            Book a demo
          </a>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label="Menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
