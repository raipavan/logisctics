export function DemoBookingSection() {
  return (
    <section className="section demo" id="demo" aria-labelledby="demo-h">
      <div className="wrap">
        <div className="demo-card">
          <div className="demo-card__form">
            <p className="eyebrow">07 — Demo</p>
            <h2 id="demo-h">Book a walkthrough.</h2>
            <p>
              Share your freight modes and monthly shipment volume. We walk through a live dispatch, carrier call and customs filing on your own documents.
            </p>

            <form
              className="form demo-form"
              action="mailto:demo@plexeusdesk.example"
              method="post"
              encType="text/plain"
              data-endpoint=""
              data-sent="Your demo request is in. We reply within one working day."
              noValidate
            >
              <div className="field">
                <label htmlFor="f-name">Name</label>
                <input
                  id="f-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-describedby="f-name-err"
                />
                <p className="field__error" id="f-name-err" hidden>
                  Write your full name.
                </p>
              </div>

              <div className="field">
                <label htmlFor="f-email">Work email</label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  aria-describedby="f-email-err"
                />
                <p className="field__error" id="f-email-err" hidden>
                  Write a work email address with an @ symbol.
                </p>
              </div>

              <div className="field">
                <label htmlFor="f-company">Company</label>
                <input
                  id="f-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  required
                  aria-describedby="f-company-err"
                />
                <p className="field__error" id="f-company-err" hidden>
                  Write your company name.
                </p>
              </div>

              <div className="field">
                <label htmlFor="f-volume">Monthly shipments</label>
                <input
                  id="f-volume"
                  name="volume"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  aria-describedby="f-volume-err"
                />
                <p className="field__error" id="f-volume-err" hidden>
                  Write your approximate monthly shipment count as a number.
                </p>
              </div>

              <div className="btn-row">
                <button className="btn btn--primary" type="submit">
                  Book a demo
                </button>
              </div>
              <p className="form__status" role="status" data-form-status="" />
              <p className="t-small muted">We reply within one working day.</p>
            </form>
          </div>

          <figure className="demo-card__media">
            <img
              src="videos/demo-terminal.jpg"
              alt="Container terminal yard at golden hour with stacked shipping containers, freight trucks and port bridge"
              width={1200}
              height={900}
              loading="lazy"
            />
            <figcaption>
              <i aria-hidden="true" />
              Rotterdam terminal · live yard
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
