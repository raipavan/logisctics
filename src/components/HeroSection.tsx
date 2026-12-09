export function HeroSection() {
  return (
    <section className="hero hero--cargo" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero__split">
          <div className="hero__copy">
            <h1 id="hero-h">
              <span>Move freight smarter.</span>
              <span>Move business forward.</span>
            </h1>

            <p className="hero__lead">
              One desk to run air, ocean and road freight: compare rates, book capacity and follow every load from pickup to settled invoice.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#demo">
                Book a demo
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <a className="hero__video-link" href="#operations">
                <span className="hero__play" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.2 1.9 10 6l-6.8 4.1Z" fill="currentColor" />
                  </svg>
                </span>
                Watch the film
              </a>
            </div>

            <dl className="hero__facts">
              <div>
                <dt>10×</dt>
                <dd>Faster booking</dd>
              </div>
              <div>
                <dt>180+</dt>
                <dd>Countries</dd>
              </div>
              <div>
                <dt>99.9%</dt>
                <dd>Uptime</dd>
              </div>
            </dl>
          </div>

          <figure className="hero__visual" data-enter-media="">
            <div className="hero__media">
              <video
                id="hero-video"
                className="hero__video"
                src="videos/hero-aerial.mp4"
                poster="videos/hero-aerial-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Black-and-white aerial view of a container terminal with stacked sea containers, gantry cranes, trucks and a cargo vessel at the quay"
              />
            </div>
            <figcaption className="hero__caption">
              <span>Live network</span>
              <span>12,480 shipments</span>
            </figcaption>
          </figure>
        </div>

        <p className="hero-strip hero__trust">
          Dispatch, customs and freight billing for shippers and forwarders in 180+ countries.
        </p>
      </div>
    </section>
  );
}
