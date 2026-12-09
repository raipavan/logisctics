import { COMMAND_TABS, LOAD_QUEUE_ROWS } from '../data/logisticsData';

export function CommandTourSection() {
  return (
    <section
      className="section command"
      id="command"
      aria-labelledby="command-h"
    >
      <div className="wrap grid">
        <div className="span-6 stack-6">
          <div className="section-head">
            <p className="eyebrow">05 — Control</p>
            <h2 id="command-h">
              Inspect every PlexeusDesk decision.{' '}
              <span className="muted">Carrier checks, reroutes and trade files.</span>
            </h2>
          </div>

          <div className="tabs" role="tablist" aria-label="PlexeusDesk workflows">
            {COMMAND_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                className="tab"
                type="button"
                role="tab"
                aria-selected={idx === 0 ? 'true' : 'false'}
                aria-controls={`${tab.id} ${tab.screenId}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {COMMAND_TABS.map((tab, idx) => (
            <div
              key={tab.id}
              id={tab.id}
              role="tabpanel"
              hidden={idx !== 0}
              className="stack-4"
            >
              <p className="t-lead">{tab.summary}</p>
              <p>
                <a className="link" href={tab.linkHref}>
                  {tab.linkLabel}
                </a>
              </p>
            </div>
          ))}
        </div>

        <div className="command-visual span-6 start-7">
          <div className="command-visual__bar">
            <span>audit log · PX-8841</span>
            <span className="command-visual__live">
              <i />
              Live
            </span>
          </div>
          <div className="frame frame--split frame--lit command-frame">
            <div className="stage stage--fade-br">
            <div
              id="tab-screen-reroute"
              className="at-corner to-edge"
              style={{ '--ax': '40px', '--ay': '40px' } as React.CSSProperties}
            >
              <div
                className="ui ui-panel ui-win"
                data-ui="window"
                data-open="Running"
                data-work="Checking"
                data-done="Cleared"
              >
                <div className="ui-win__bar">
                  <span className="ui-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="ui-win__crumb">
                    Reroutes <i>/</i> <b>Exceptions</b>
                  </span>
                  <span className="ui-spacer" />
                  <span className="ui-win__search" aria-hidden="true">
                    <svg className="ui-icon" viewBox="0 0 16 16">
                      <circle cx="7" cy="7" r="4.5" />
                      <path d="m10.5 10.5 3 3" />
                    </svg>
                    <span className="ui-win__ph">Filter</span>
                    <span className="ui-kbd">/</span>
                  </span>
                </div>
                <div className="ui-win__body">
                  <div className="ui-win__main" style={{ gridColumn: '1 / -1' }}>
                    <div className="ui-win__cols" aria-hidden="true">
                      <span>Lane</span>
                      <span>Action</span>
                      <span>Status</span>
                      <span>Age</span>
                    </div>
                    <ul className="ui-win__rows">
                      {LOAD_QUEUE_ROWS.slice(0, 7).map((row) => (
                        <li className="ui-win__row" data-row="" key={row.id}>
                          <span className="ui-avatar" data-tone={row.tone}>
                            {row.initials}
                          </span>
                          <span className="ui-win__who">{row.shipper}</span>
                          <span className="ui-win__sub">{row.laneAndTask}</span>
                          <span
                            className={`ui-win__st${row.statusClass ? ` ${row.statusClass}` : ''}`}
                            data-st=""
                          >
                            {row.status}
                          </span>
                          <span className="ui-win__age">{row.age}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div
              id="tab-screen-carrier"
              hidden
              className="at-rise fit"
              style={
                {
                  '--fit-max': '380px',
                  '--ax': 'max(24px, 50% - 190px)',
                  '--ay': '48px',
                  '--ay-sm': '20px',
                } as React.CSSProperties
              }
            >
              <div className="ui ui-panel ui-checks" data-ui="checklist">
                <div className="ui-checks__head">
                  <div className="ui-title">Carrier check · MC-741902</div>
                  <span className="ui-spacer" />
                  <div className="ui-meta" data-checks-count="">
                    4 of 5
                  </div>
                </div>
                <div className="ui-checks__bar">
                  <i data-checks-bar="" style={{ '--k': 0.8 } as React.CSSProperties} />
                </div>
                <ul className="ui-checks__list">
                  <li className="ui-check is-done">
                    <span className="ui-check__box">
                      <svg viewBox="0 0 16 16">
                        <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                      </svg>
                    </span>
                    <span className="ui-check__label">FMCSA common authority active</span>
                  </li>
                  <li className="ui-check is-done">
                    <span className="ui-check__box">
                      <svg viewBox="0 0 16 16">
                        <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                      </svg>
                    </span>
                    <span className="ui-check__label">$250k reefer cargo policy verified</span>
                  </li>
                  <li className="ui-check is-done">
                    <span className="ui-check__box">
                      <svg viewBox="0 0 16 16">
                        <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                      </svg>
                    </span>
                    <span className="ui-check__label">ELD GPS feed connected</span>
                  </li>
                  <li className="ui-check is-done">
                    <span className="ui-check__box">
                      <svg viewBox="0 0 16 16">
                        <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                      </svg>
                    </span>
                    <span className="ui-check__label">Rate confirmation $2,380 signed</span>
                  </li>
                  <li className="ui-check">
                    <span className="ui-check__box">
                      <svg viewBox="0 0 16 16">
                        <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                      </svg>
                    </span>
                    <span className="ui-check__label">Signed POD uploaded at dock</span>
                  </li>
                </ul>
              </div>
            </div>

            <div
              id="tab-screen-files"
              hidden
              className="at-rise fit"
              style={
                {
                  '--fit-max': '420px',
                  '--ax': 'max(24px, 50% - 210px)',
                  '--ay': '48px',
                  '--ay-sm': '20px',
                } as React.CSSProperties
              }
            >
              <div className="ui ui-notify" data-ui="notify">
                <ul className="ui-notify__list" data-notify-list="">
                  <li className="ui-note">
                    <span className="ui-agent ui-note__av" aria-hidden="true" />
                    <span className="ui-note__text">
                      <span className="ui-note__title">
                        Split load PX-8841 to LH-8342<time>now</time>
                      </span>
                      <span className="ui-note__body">
                        Rotterdam berth delayed 38h · Friday slot held
                      </span>
                    </span>
                    <span className="ui-btn ui-btn--sm ui-note__btn">Review</span>
                  </li>
                  <li className="ui-note">
                    <span className="ui-avatar ui-note__av" data-tone="5">
                      DK
                    </span>
                    <span className="ui-note__text">
                      <span className="ui-note__title">
                        Chicago door B4 moved to 07:30<time>4m</time>
                      </span>
                      <span className="ui-note__body">
                        Drayage carrier MC-741902 confirmed gate pass
                      </span>
                    </span>
                  </li>
                  <li className="ui-note">
                    <span className="ui-note__ico">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                      </svg>
                    </span>
                    <span className="ui-note__text">
                      <span className="ui-note__title">
                        14 customs entries cleared<time>11m</time>
                      </span>
                      <span className="ui-note__body">
                        CBP ACE release code 1C across Savannah and ORD
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
