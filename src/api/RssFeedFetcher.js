class RssFeedFetcher {
  constructor() {
      this.rssFeed = 'https://anchor.fm/s/10421aa84/podcast/rss';
  }

    parseXMLString(itemElement: mixed, node: string): string {
        const html = itemElement.querySelector(node).innerHTML;
        let newStr = html.replace(/^<!\[CDATA\[/, "");
        newStr = newStr.replace(/\]\]>$/, "");
        return newStr;
  }

  formatDate(dateString: string): string {
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return date.toLocaleDateString('en-US', options);
  }

  fetchSummary() {
    fetch(this.rssFeed)
        .then(response => response.text())
        .then(str => new window.DOMParser()
            .parseFromString(str, "text/xml"))
        .then(data => {
            const channel = data.querySelectorAll("channel");

            let html = ``;
            channel.forEach(itemElement => {
              html += `
              <div>
              ${itemElement.querySelector("title").innerHTML}
              <h2 className="text-white mb-4">About ${this.parseXMLString(itemElement, "title")}</h2>

              <p>${this.parseXMLString(itemElement, "description")}</p>
              </div>
              `;
            });

            var summary = document.getElementById("rss-summary-id");
            if (summary) {
                summary.innerHTML = html;
            }
        });
      }

  // The feed has no Spotify episode IDs, but each episode link
  // (.../pod/show/<profile>/episodes/<slug>) maps to a Spotify for Creators embed.
  toEmbedUrl(link: string): ?string {
    const match = link.match(/\/pod\/(?:show|profile)\/([^/]+)\/episodes\/([^/?#]+)/);
    if (!match) {
      return null;
    }
    return `https://creators.spotify.com/pod/profile/${match[1]}/embed/episodes/${match[2]}`;
  }

  fetchEpisodes() {
    fetch(this.rssFeed)
        .then(response => response.text())
        .then(str => new window.DOMParser()
            .parseFromString(str, "text/xml"))
        .then(data => {
            const items = data.querySelectorAll("item");

            let html = ``;
            items.forEach(itemElement => {
                const link = this.parseXMLString(itemElement, "link");
                const title = this.parseXMLString(itemElement, "title");
                const embedUrl = this.toEmbedUrl(link);
                const player = embedUrl
                    ? `<iframe class="episode-embed" title="${title.replace(/"/g, "&quot;")}"
                               data-src="${embedUrl}" frameborder="0" scrolling="no"></iframe>`
                    : ``;
                html += `
                    <div>
                        <h4>
                            <a href=${link}
                               target="_blank" rel="noopener">
                                 ${title}
                                 <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            </a>
                        </h4>
                        ${player}
                        <p>
                           ${this.parseXMLString(itemElement, "description")}
                        </p>
                        <p>Published: ${this.formatDate(this.parseXMLString(itemElement, "pubDate"))}</p>
                        <p>Duration: ${this.parseXMLString(itemElement, "duration")}</p>
                        <hr />
                    </div>
                    `;
            });

            var feed = document.getElementById("rss-feed-id");
            if (feed) {
                feed.innerHTML = html;
                this.lazyLoadPlayers(feed);
            }
        });
      }

  // Spotify players are slow to load, so only start loading each one when it
  // scrolls close to the viewport (native loading="lazy" starts much earlier).
  lazyLoadPlayers(container: HTMLElement) {
    const players = container.querySelectorAll("iframe[data-src]");
    const load = (iframe) => {
      iframe.src = iframe.dataset.src;
      iframe.removeAttribute("data-src");
    };

    if (!("IntersectionObserver" in window)) {
      players.forEach(load);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          load(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "800px 0px" });
    players.forEach((iframe) => observer.observe(iframe));
  }
    }

export default RssFeedFetcher;
