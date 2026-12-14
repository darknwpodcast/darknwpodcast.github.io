// Spotify's show embed opens on the show's featured trailer (currently Season 1).
const SHOW_EMBED_URL =
  "https://open.spotify.com/embed/show/76qB6wBKZL129MppCz8tZC?utm_source=generator&theme=0";
const S02_TRAILER_EMBED_URL =
  "https://open.spotify.com/embed/episode/59jkY5joN7OoDQtGZLpLp0?utm_source=generator&theme=0";

const EMBED_ALLOW =
  "clipboard-write; encrypted-media; fullscreen; picture-in-picture";

function LatestRelease() {
  return (
    <>
      <section className="projects-section bg-light" id="projects">
        <div className="container px-4 px-lg-5">
          <div className="row gx-4 gy-4 justify-content-center">
            <div className="col-lg-6">
              <iframe className="home-embed" title="Dark Northwest on Spotify"
                data-testid="embed-iframe-2"
                src={SHOW_EMBED_URL}
                frameBorder="0"
                allowFullScreen=""
                allow={EMBED_ALLOW}
                loading="lazy"></iframe>
            </div>
            <div className="col-lg-6">
              <iframe className="home-embed" title="Season 2 Trailer"
                data-testid="embed-iframe-3"
                src={S02_TRAILER_EMBED_URL}
                frameBorder="0"
                allowFullScreen=""
                allow={EMBED_ALLOW}
                loading="lazy"></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LatestRelease;
