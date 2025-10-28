import styles from "./Footer.module.css";

const footerLinks = {
  Product: ["Overview", "Pricing", "Security"],
  Company: ["About", "Careers", "Press"],
  Support: ["Help Center", "Contact", "Status"]
};

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <span className={styles.logo}>P2M Connect</span>
          <p>
            A refined space for spontaneous conversations. Match instantly, explore curated rooms,
            and build connections that feel as smooth as the interface.
          </p>
        </div>
        <div className={styles.linksGrid}>
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h4>{title}</h4>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <a href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.bottomBar}>
        <span>© {new Date().getFullYear()} P2M Connect. All rights reserved.</span>
        <div className={styles.policyLinks}>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
