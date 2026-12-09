import { LOAD_QUEUE_ROWS, PIPELINE_STEPS } from '../data/logisticsData';

export function DeskAppFrame() {
  return (
    <section className="section desk" id="desk" aria-labelledby="desk-h">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">01 — The desk</p>
          <div className="section-intro__row">
            <h2 id="desk-h">One queue for every shipment.</h2>
            <div className="section-intro__aside">
              <p>
                Orders arrive from your ERP or email inbox. PlexeusDesk picks the transport mode, negotiates carrier capacity, files customs papers and audits proof of delivery.
              </p>
              <a className="link" href="#functions">
                See all six functions
              </a>
            </div>
          </div>
        </div>

        <div className="desk-browser">
          <div className="desk-browser__bar" aria-hidden="true">
            <span className="desk-browser__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="desk-browser__url">dispatch.plexeusdesk.app</span>
            <span className="desk-browser__live">
              <i />
              Live
            </span>
          </div>

          <div
            className="ui app"
            role="img"
            aria-label="PlexeusDesk application showing ten active ocean, air and road loads beside the five-step autonomous execution pipeline for load PX-8841"
            data-ui-pause-host=""
          >
            <div className="app__pane app__pane--list">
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
                    PlexeusDesk <i>/</i> <b>Active loads</b>
                  </span>
                  <span className="ui-spacer" />
                  <span className="ui-win__search" aria-hidden="true">
                    <svg className="ui-icon" viewBox="0 0 16 16">
                      <circle cx="7" cy="7" r="4.5" />
                      <path d="m10.5 10.5 3 3" />
                    </svg>
                    <span className="ui-win__ph">Search</span>
                    <span className="ui-kbd">/</span>
                  </span>
                </div>
                <div className="ui-win__body">
                  <nav className="ui-win__side" aria-hidden="true">
                    <span className="ui-win__nav is-on">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <path d="M2.5 9h3l1 1.5h3l1-1.5h3" />
                        <path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z" />
                      </svg>
                      Active<em>18</em>
                    </span>
                    <span className="ui-win__nav">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <circle cx="8" cy="8" r="5.5" />
                        <path d="M8 5v3l2 1.5" />
                      </svg>
                      Customs<em>4</em>
                    </span>
                    <span className="ui-win__nav">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <path d="M3 4.5h10M3 8h10M3 11.5h6" />
                      </svg>
                      Docks<em>7</em>
                    </span>
                    <span className="ui-win__nav">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                      </svg>
                      Settled
                    </span>
                    <span className="ui-win__label">Modes</span>
                    <span className="ui-win__nav">
                      <span className="ui-win__hash">#</span>Ocean
                    </span>
                    <span className="ui-win__nav">
                      <span className="ui-win__hash">#</span>Air
                    </span>
                    <span className="ui-win__nav">
                      <span className="ui-win__hash">#</span>Road
                    </span>
                  </nav>
                  <div className="ui-win__main">
                    <div className="ui-win__cols" aria-hidden="true">
                      <span>Lane</span>
                      <span>Action</span>
                      <span>Status</span>
                      <span>Age</span>
                    </div>
                    <ul className="ui-win__rows">
                      {LOAD_QUEUE_ROWS.map((row) => (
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

            <div className="app__pane app__pane--open" data-ui-loop="">
              <div className="ui ui-panel ui-pipe" data-ui="pipeline-board">
                <div className="ui-pipe__head">
                  <svg
                    className="ui-icon ui-pipe__branch"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <circle cx="4.5" cy="3.5" r="1.5" />
                    <circle cx="4.5" cy="12.5" r="1.5" />
                    <circle cx="11.5" cy="5" r="1.5" />
                    <path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6" />
                  </svg>
                  <span className="ui-pipe__repo">load/rotterdam-ord</span>
                  <i className="ui-pipe__slash">/</i>
                  <code className="ui-pipe__ref">PX-8841</code>
                  <span className="ui-pipe__run">12 pallets</span>
                  <span className="ui-spacer" />
                  <span className="ui-pipe__total">
                    <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="8.5" r="5.5" />
                      <path d="M8 5.5v3l2 1.25M6.5 1.75h3" />
                    </svg>
                    <span data-pipe-total="">10s</span>
                  </span>
                  <span
                    className="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip"
                    data-pipe-chip=""
                    data-done="Cleared"
                  >
                    Running
                  </span>
                </div>
                <div className="ui-pipe__commit">
                  <span className="ui-avatar" data-tone="1">
                    PX
                  </span>
                  <span className="ui-pipe__msg">Split 4 urgent pallets to air cargo</span>
                  <code className="ui-pipe__sha">MSCU-492810</code>
                  <button
                    className="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn"
                    type="button"
                    tabIndex={-1}
                    data-pipe-btn=""
                    data-done="Replay"
                  >
                    Hold
                  </button>
                </div>
                <ol className="ui-pipe__steps">
                  {PIPELINE_STEPS.map((step) => (
                    <li
                      className={`ui-pipe__step${step.state ? ` ${step.state}` : ''}`}
                      data-step={step.key}
                      style={step.progress ? ({ '--k': step.progress } as React.CSSProperties) : undefined}
                      key={step.key}
                    >
                      <span className="ui-pipe__ico">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                        </svg>
                      </span>
                      <span className="ui-pipe__name">
                        <span className="ui-pipe__tool" aria-hidden="true">
                          <img src={step.icon} alt="" />
                        </span>
                        <span className="ui-pipe__nm">{step.name}</span>
                      </span>
                      <code className="ui-pipe__cmd">{step.cmd}</code>
                      <span className="ui-pipe__time" data-time={step.doneTime ?? ''}>
                        {step.time}
                      </span>
                      <span className="ui-pipe__bar">
                        <i />
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="ui-pipe__log" aria-hidden="true">
                  {PIPELINE_STEPS.flatMap((step) =>
                    step.logs.map((line, idx) => (
                      <span
                        className={`ui-pipe__line${line.active ? ' is-on' : ''}`}
                        data-step={step.key}
                        key={`${step.key}-${idx}`}
                      >
                        {line.isCmd && <b>$</b>}
                        {line.text}
                      </span>
                    )),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <ul className="desk-mobile" aria-label="Active loads">
          <li className="desk-mobile__head">
            <span>Active loads</span>
            <span>10 open</span>
          </li>
          {LOAD_QUEUE_ROWS.slice(0, 5).map((row) => (
            <li className="desk-mobile__row" key={row.id}>
              <span className="ui-avatar" data-tone={row.tone}>
                {row.initials}
              </span>
              <span className="desk-mobile__main">
                <b>{row.shipper}</b>
                <small>{row.laneAndTask}</small>
              </span>
              <span className={`desk-mobile__st${row.statusClass ? ` ${row.statusClass}` : ''}`}>
                {row.status}
                <time>{row.age}</time>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
