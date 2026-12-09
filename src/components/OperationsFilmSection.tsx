export function OperationsFilmSection() {
  return (
    <section className="section operations" id="operations" aria-labelledby="operations-h">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">02 — Operations</p>
          <div className="section-intro__row">
            <h2 id="operations-h">Multimodal logistics across ocean, air and road.</h2>
            <div className="section-intro__aside">
              <p>
                When a container ship slips its berth, PlexeusDesk shifts urgent pallets onto air cargo and holds drayage trucks until the quay crane clears the box.
              </p>
            </div>
          </div>
        </div>

        {/* CLIENT FILE operations-film: public/videos/hero-multimodal.mp4 (1280x720, H.264, 10s multimodal port, air and truck loop) and public/videos/hero-multimodal-poster.jpg */}
        <figure
          className="frame frame--photo ops-frame"
          data-visual=""
          data-ui-pause-host=""
          id="ops-video-frame"
        >
          <video
            className="frame__img ops-video"
            src="videos/hero-multimodal.mp4"
            poster="videos/hero-multimodal-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Twilight port terminal with container ship under gantry cranes, cargo aircraft overhead and freight trucks moving along the quay"
          />
          <figcaption className="ops-caption">
            <span className="ops-caption__live">
              <i />
              Live terminal feed
            </span>
            <span>Rotterdam → Chicago</span>
            <span>Ocean · Air · Drayage</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
