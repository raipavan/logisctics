export function FunctionsGridSection() {
  return (
    <section
      className="section functions"
      id="functions"
      aria-labelledby="functions-h"
    >
      <div className="wrap">
        <div className="group">
          <div className="section-intro">
            <p className="eyebrow">03 — Functions</p>
            <div className="section-intro__row">
              <h2 id="functions-h">Six logistics functions, one desk.</h2>
              <div className="section-intro__aside">
                <p>Dispatch, carrier calls, customs, dock scheduling and freight billing run together instead of in separate inboxes.</p>
              </div>
            </div>
          </div>

          <div className="grid">
            <article className="card card--row m-nolift span-6">
              <p className="func__num">01 / Rates</p>
              <h3>Quotes and books carrier lanes</h3>
              <p>
                Negotiates spot truck, ocean and air rates inside your spend cap and sends signed rate confirmations.
              </p>
              <div className="panel panel--flush panel--flat">
                <div className="stage stage--fade-b">
                  <div
                    className="at-rise fit to-edge"
                    style={
                      {
                        '--fit-max': '400px',
                        '--ax': 'max(24px, 50% - 200px)',
                        '--ay': '28px',
                        '--ay-sm': '16px',
                      } as React.CSSProperties
                    }
                    data-ui-loop=""
                  >
                    <div className="ui ui-panel ui-chat" data-ui="chat">
                      <div className="ui-head">
                        <span className="ui-agent" aria-hidden="true" />
                        <div className="ui-title">PlexeusDesk</div>
                        <span className="ui-chat__online">Active</span>
                        <span className="ui-spacer" />
                      </div>
                      <div className="ui-chat__body">
                        <div className="ui-chat__day">Today, 10:42</div>
                        <div className="ui-msg ui-msg--me" data-chat-q="">
                          <span className="ui-msg__text">
                            Cover FTL reefer Atlanta to Laredo for 06:00 pickup.
                          </span>
                        </div>
                        <div className="ui-msg ui-msg--bot" data-chat-a="">
                          <span className="ui-agent ui-msg__av" aria-hidden="true" />
                          <span className="ui-msg__col">
                            <span className="ui-chat__typing" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                            <span className="ui-chat__answer">
                              Called 4 carriers. Locked <b>MC-741902 at $2,380</b> and sent rate confirmation.
                            </span>
                            <span className="ui-chat__srcs">
                              <span className="ui-chat__src">
                                <svg className="ui-icon" viewBox="0 0 16 16">
                                  <path d="M4 2.5h5l3 3v8H4z" />
                                  <path d="M9 2.5v3h3" />
                                </svg>
                                Rate con #8839
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="ui-chat__input">
                        <span className="ui-chat__ph">Send dispatch note</span>
                        <span className="ui-chat__send" aria-hidden="true">
                          <svg viewBox="0 0 16 16" width="14" height="14">
                            <path
                              d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card card--row m-nolift span-6">
              <p className="func__num">02 / Customs</p>
              <h3>Clears customs and bills of lading</h3>
              <p>
                Reads commercial invoices and packing lists, checks HS tariff codes, and files entries before arrival.
              </p>
              <div className="panel panel--flush panel--flat">
                <div className="stage stage--fade-b">
                  <div
                    className="at-rise fit to-edge"
                    style={
                      {
                        '--fit-max': '440px',
                        '--ax': 'max(24px, 50% - 220px)',
                        '--ay': '28px',
                        '--ay-sm': '16px',
                      } as React.CSSProperties
                    }
                  >
                    <div className="ui ui-doc" data-ui="doc">
                      <article className="ui-doc__page">
                        <div className="ui-doc__label">Bill of lading · MSCU-492810</div>
                        <div className="ui-doc__title">CBP Entry 7501 &amp; ISF</div>
                        <div className="ui-doc__text">
                          12 pallets classified under{' '}
                          <mark className="ui-doc__mark is-on">HS 8471.50.01</mark>, 6,420 kg,{' '}
                          <mark
                            className="ui-doc__mark"
                            data-kind="Matched"
                            data-msg="Packing list weight and unit count match invoice #9042."
                            data-where="CBP ACE pre-filing check"
                          >
                            $148,600 CIF
                          </mark>.
                        </div>
                        <div className="ui-doc__text">
                          Importer security filing cleared for release code 1C before Rotterdam berth loading.
                        </div>
                      </article>
                      <aside className="ui-doc__note ui-panel is-on" aria-live="polite">
                        <div className="ui-doc__kind">
                          <span className="ui-doc__dot" />
                          <span data-doc-kind="">Verified</span>
                        </div>
                        <div className="ui-doc__msg" data-doc-msg="">
                          HS 8471.50 matches tariff schedule and commercial invoice.
                        </div>
                        <div className="ui-doc__where" data-doc-where="">
                          Customs Desk · Entry 7501
                        </div>
                      </aside>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div className="grid">
          <article className="card card--row m-nolift span-6">
            <p className="func__num">03 / Intake</p>
            <h3>Ingests EDI, PDF and email tenders</h3>
            <p>
              Parses rate quotes, Excel packing lists and EDI 204 tenders directly into live dispatch and dock queues.
            </p>
            <div className="panel panel--flush panel--flat">
              <div className="stage stage--fade-br">
                <div
                  className="at-corner wide"
                  style={
                    {
                      '--w': '680px',
                      '--ax': '28px',
                      '--ay': '28px',
                      '--ay-sm': '16px',
                    } as React.CSSProperties
                  }
                >
                  <div
                    className="ui ui-files"
                    data-ui="files"
                    data-reading="Reading {n} of {total}"
                  >
                    <div className="ui-files__status">
                      <span className="ui-dot" />
                      <span data-files-status="">6 shipping files parsed</span>
                    </div>
                    <ul className="ui-files__grid">
                      <li className="ui-file is-done">
                        <span className="ui-file__icon">
                          <img src="assets/icons/demo/pdf.svg" alt="" />
                        </span>
                        <span className="ui-file__name">Bill of lading.pdf</span>
                        <span className="ui-file__kind">PDF</span>
                        <span className="ui-file__bar">
                          <i />
                        </span>
                        <span className="ui-file__check">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path
                              d="m4.5 8.2 2.3 2.3 4.7-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </li>
                      <li className="ui-file is-done">
                        <span className="ui-file__icon">
                          <img src="assets/icons/demo/xlsx.svg" alt="" />
                        </span>
                        <span className="ui-file__name">Packing list.xlsx</span>
                        <span className="ui-file__kind">Excel</span>
                        <span className="ui-file__bar">
                          <i />
                        </span>
                        <span className="ui-file__check">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path
                              d="m4.5 8.2 2.3 2.3 4.7-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </li>
                      <li className="ui-file is-done">
                        <span className="ui-file__icon">
                          <img src="assets/icons/demo/xml.svg" alt="" />
                        </span>
                        <span className="ui-file__name">EDI-204 tender</span>
                        <span className="ui-file__kind">XML</span>
                        <span className="ui-file__bar">
                          <i />
                        </span>
                        <span className="ui-file__check">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path
                              d="m4.5 8.2 2.3 2.3 4.7-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </li>
                      <li className="ui-file is-done">
                        <span className="ui-file__icon">
                          <img src="assets/icons/demo/gmail.svg" alt="" />
                        </span>
                        <span className="ui-file__name">Carrier quote</span>
                        <span className="ui-file__kind">Gmail</span>
                        <span className="ui-file__bar">
                          <i />
                        </span>
                        <span className="ui-file__check">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path
                              d="m4.5 8.2 2.3 2.3 4.7-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </li>
                      <li className="ui-file is-done">
                        <span className="ui-file__icon">
                          <img src="assets/icons/demo/slack.svg" alt="" />
                        </span>
                        <span className="ui-file__name">Dock alerts</span>
                        <span className="ui-file__kind">Slack</span>
                        <span className="ui-file__bar">
                          <i />
                        </span>
                        <span className="ui-file__check">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path
                              d="m4.5 8.2 2.3 2.3 4.7-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </li>
                      <li className="ui-file is-done">
                        <span className="ui-file__icon">
                          <img src="assets/icons/demo/google-sheets.svg" alt="" />
                        </span>
                        <span className="ui-file__name">Tariff schedule</span>
                        <span className="ui-file__kind">Sheets</span>
                        <span className="ui-file__bar">
                          <i />
                        </span>
                        <span className="ui-file__check">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path
                              d="m4.5 8.2 2.3 2.3 4.7-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="card card--row m-nolift span-6">
            <p className="func__num">04 / Guardrails</p>
            <h3>Enforces spend and audit rules</h3>
            <p>
              Approves 3-way matched carrier invoices against GPS dock timestamps and holds exceptions above your limit.
            </p>
            <div className="panel panel--flush panel--flat">
              <div className="stage stage--fade-b">
                <div
                  className="at-right to-edge"
                  style={
                    {
                      '--ax': '28px',
                      '--ay': '28px',
                      '--ay-sm': '16px',
                    } as React.CSSProperties
                  }
                >
                  <div className="ui ui-panel ui-toggles" data-ui="toggles">
                    <div className="ui-head">
                      <svg
                        className="ui-icon ui-toggles__ico"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z" />
                        <path d="m5.8 8 1.6 1.6 3-3.2" />
                      </svg>
                      <div className="ui-title">Desk guardrails</div>
                      <span className="ui-spacer" />
                      <div className="ui-meta" data-tg-count="">
                        4 of 5 on
                      </div>
                    </div>
                    <ul className="ui-toggles__list">
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Book spot loads up to $3,200</span>
                          <span className="ui-tg__sub">Above that, asks your lead</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="Book spot loads up to 3,200 dollars"
                        >
                          <i />
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">File ISF and customs entry</span>
                          <span className="ui-tg__sub">Ocean FCL, LCL and air cargo</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="File ISF and customs entry"
                        >
                          <i />
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Approve hazmat waivers</span>
                          <span className="ui-tg__sub">Routes to safety officer</span>
                        </span>
                        <button
                          className="ui-switch"
                          type="button"
                          role="switch"
                          aria-checked="false"
                          aria-label="Approve hazmat waivers"
                        >
                          <i />
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Reassign warehouse dock doors</span>
                          <span className="ui-tg__sub">Tracks vessel and ELD ETAs</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="Reassign warehouse dock doors"
                        >
                          <i />
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Settle 3-way matched invoices</span>
                          <span className="ui-tg__sub">Rate con, signed POD and GPS</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="Settle 3-way matched invoices"
                        >
                          <i />
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
