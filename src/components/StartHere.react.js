const EMBED_BASE =
  "https://creators.spotify.com/pod/profile/darknwpodcast/embed/episodes/";

const PATHS = [
  {
    heading: "Want a serialized story?",
    intro: "Follow one mystery across a whole season. Start at the beginning of either season:",
    episodes: [
      {
        title: "S01E00 - The Skier",
        blurb: "The Season 1 prologue, set near Stevens Pass.",
        slug: "S01E00---The-Skier-e373dqk",
      },
      {
        title: "S02E01 - The Wellness Influencer",
        blurb: "Season 2 begins in Olalla, WA.",
        slug: "S02E01---The-Wellness-Influencer-e3raaq4",
      },
    ],
  },
  {
    heading: "Prefer an anthology?",
    intro: "Tales of the Dark Northwest: standalone stories, each one complete in a single episode.",
    episodes: [
      {
        title: "Tales E01 - A Thousand Steps",
        blurb: "A visit to the haunted Thousand Steps in Spokane, WA.",
        slug: "Tales-E01---A-Thousand-Steps-e3eau2h",
      },
    ],
  },
];

// Styled to match the map section on the About page (dark, full-width).
function StartHere() {
  return (
    <section className="start-here-section" id="start-here">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <h2 className="text-white mb-4 text-center">
              Don't know where to start?
            </h2>
            <p className="text-white-50 mb-5 text-center">
              Pick the kind of story you're in the mood for
            </p>
            <div className="row gx-5 gy-4">
              {PATHS.map((path) => (
                <div className="col-lg-6" key={path.heading}>
                  <h4 className="text-white">{path.heading}</h4>
                  <p className="text-white-50">{path.intro}</p>
                  {path.episodes.map((episode) => (
                    <div key={episode.slug}>
                      <h5 className="text-white mb-1">{episode.title}</h5>
                      <p className="text-white-50 mb-0">{episode.blurb}</p>
                      <iframe
                        className="episode-embed"
                        title={episode.title}
                        src={EMBED_BASE + episode.slug}
                        frameBorder="0"
                        scrolling="no"
                      ></iframe>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StartHere;
