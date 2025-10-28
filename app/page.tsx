import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import styles from "./page.module.css";

const highlights = [
  {
    title: "Instant Rooms",
    description: "Jump into curated spaces that match your vibe and meet new voices with one tap."
  },
  {
    title: "Visual Moments",
    description: "Share mood boards, reels, and snapshots while you chat—like DMs but cinematic."
  },
  {
    title: "Night Mode Crafted",
    description: "OLED-friendly interface with diffused lighting and depth for late-night scrolls."
  }
];

const stories = [
  {
    quote:
      "We met in a synthwave listening room and now co-host weekly midnight sessions—Nebula keeps it effortless.",
    author: "Kai & Rowan"
  },
  {
    quote: "It feels like Instagram’s best bits fused with the calm elegance of Apple’s design language.",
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
            <h1>The stranger chat built for nightfall creators.</h1>
            <p>
              Claim your alias, explore immersive rooms, and move from text to video seamlessly. Designed for
              connection seekers who crave both spontaneity and aesthetic calm.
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
                        <span>@night{index + 1}</span>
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
              Follow creators, save ambient rooms, and keep your midnight crew synced across devices. Nebula
              Connect pairs algorithmic serendipity with control, so you choose who enters your orbit.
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
      </main>
      <Footer />
    </div>
  );
}
