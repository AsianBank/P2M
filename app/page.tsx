import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import styles from "./page.module.css";

const highlights = [
  {
    title: "Instant Pairing",
    description: "Tap in, get matched, and start a private conversation with a fellow explorer in seconds."
  },
  {
    title: "Curated Rooms",
    description: "Browse moody lounges and themed spaces designed to keep conversations flowing."
  },
  {
    title: "Crafted in Dark Mode",
    description: "OLED-friendly gradients and glassy surfaces tuned for late-night connections."
  }
];

const stories = [
  {
    quote:
      "We matched randomly on P2M Connect and still host nightly check-ins. The vibe feels premium without the friction.",
    author: "Kai & Rowan"
  },
  {
    quote: "It captures Instagram’s familiarity with Apple-level polish. Jumping between rooms is effortless.",
    author: "Em"
  }
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.backgroundGlow} />
      <Navbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>Dark social, reimagined</span>
            <h1>Meet P2M Connect, your elevated stranger chat.</h1>
            <p>
              Claim your alias, explore immersive rooms, and glide from text to face-time without fuss. Designed
              for connection seekers who want spontaneity wrapped in a premium finish.
            </p>
            <div className={styles.actions} id="join">
              <a className={styles.primaryAction} href="#join-random">
                Join Random Flow
              </a>
              <a className={styles.secondaryAction} href="#browse-rooms">
                Browse Curated Rooms
              </a>
            </div>
            <div className={styles.usernameCard}>
              <label htmlFor="username">Reserve your username</label>
              <div className={styles.usernameInputGroup}>
                <input id="username" name="username" placeholder="choose your vibe name" />
                <button type="button">Check</button>
              </div>
              <small>No sign-up walls. Claim and start chatting instantly.</small>
            </div>
          </div>
          <div className={styles.heroMock}>
            <div className={styles.mockupFrame}>
              <div className={styles.mockupTop}>
                <span />
                <span />
                <span />
              </div>
              <div className={styles.mockupBody}>
                <div className={styles.mockupScreen}>
                  <div className={styles.screenHeader}>
                    <span className={styles.screenTitle}>Aurora Lounge</span>
                    <span className={styles.screenBadge}>Live · 128</span>
                  </div>
                  <div className={styles.screenGrid}>
                    {[...Array(6)].map((_, index) => (
                      <div key={index} className={styles.screenTile}>
                        <div className={styles.avatarGlow} />
                        <span>@p2m{index + 1}</span>
                      </div>
                    ))}
                  </div>
                  <div className={styles.screenFooter}>
                    <button>Send a wave</button>
                    <button className={styles.ctaAccent}>Go live</button>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.heroOrbital}>
              <span />
              <span />
            </div>
          </div>
        </section>

        <section className={styles.featurePanel} id="features">
          {highlights.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </section>

        <section className={styles.storyPanel} id="stories">
          {stories.map((story) => (
            <figure key={story.author}>
              <blockquote>“{story.quote}”</blockquote>
              <figcaption>— {story.author}</figcaption>
            </figure>
          ))}
        </section>

        <section className={styles.communityPanel} id="community">
          <div className={styles.communityCopy}>
            <h2>Join a community that feels intimate yet infinite.</h2>
            <p>
              Follow creators, save ambient rooms, and keep your midnight crew synced across devices. P2M
              Connect blends algorithmic serendipity with control, so you choose who enters your orbit.
            </p>
            <div className={styles.downloadActions} id="app">
              <a href="#" className={styles.storeButton}>
                <span>Download on the</span>
                <strong>App Store</strong>
              </a>
              <a href="#" className={styles.storeButton}>
                <span>Get it on</span>
                <strong>Play Store</strong>
              </a>
            </div>
          </div>
          <div className={styles.communityCards}>
            <div className={styles.communityCard}>
              <h4>Room Spotlight</h4>
              <p>“Late Night Illustrators” · curated playlist · 342 active viewers</p>
            </div>
            <div className={styles.communityCard}>
              <h4>Creator Signal</h4>
              <p>@luma just dropped a new synthscape set in Neon Drift.</p>
            </div>
            <div className={styles.communityCard}>
              <h4>Moments Feed</h4>
              <p>Swipe through real-time captures from co-created sessions around the globe.</p>
            </div>
          </div>
        </section>

        <section className={styles.developerPanel} id="api">
          <div className={styles.developerHeader}>
            <h2>Backend ready for spontaneous talks.</h2>
            <p>
              Use the built-in API to match visitors with a random partner and keep conversations flowing in
              real time. Perfect for prototyping or powering a production chat experience.
            </p>
          </div>
          <div className={styles.endpointGrid}>
            <article>
              <h3>Request a match</h3>
              <p>POST <code>/api/random</code> with a username to join the live queue and get a ticket ID.</p>
              <pre>
                <code>{'{ "username": "aria" }'}</code>
              </pre>
            </article>
            <article>
              <h3>Poll for a partner</h3>
              <p>GET <code>/api/random?ticketId=...</code> to retrieve your room assignment when a partner is found.</p>
            </article>
            <article>
              <h3>Send a message</h3>
              <p>
                POST <code>/api/chat/ROOM_ID</code> with <code>sender</code> and <code>message</code> to keep the
                dialogue alive.
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
