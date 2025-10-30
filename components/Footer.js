// components/Footer.js
import styles from "../styles/Footer.module.css";
import { FaInstagram, FaLinkedinIn, FaRegCreditCard } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topRow}>
        <div className={styles.news}>
          <h3>BE THE FIRST TO KNOW</h3>
          <p className={styles.newsDesc}>Sign up for updates from App Scrip.</p>

          <form className={styles.subscribeForm} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your e-mail..."
              aria-label="email"
              className={styles.emailInput}
            />
            <button className={styles.subscribeBtn}>SUBSCRIBE</button>
          </form>
        </div>

        <div className={styles.contact}>
          <div>
            <h4>CONTACT US</h4>
            <p className={styles.contactText}>+44 221 133 5360</p>
            <p className={styles.contactText}>customercare@mettamuse.com</p>
          </div>

          <div className={styles.currency}>
            <h4>CURRENCY</h4>
            <div className={styles.currencyRow}>
              
              <span className={styles.flag} aria-hidden>🇺🇸</span>
              <span>USD</span>
            </div>
            <p className={styles.smallNote}>
              Transactions will be completed in Euros and a currency reference is available on hover.
            </p>
          </div>
        </div>
      </div>

      <hr className={styles.divider} />
      <div className={styles.bottomGrid}>
        <div className={styles.col}>
          <h4>App Scrip</h4>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>QUICK LINKS</h4>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className={styles.colRight}>
          <h4>FOLLOW US</h4>
          <div className={styles.socialRow}>
            <button className={styles.iconBtn} aria-label="instagram"><FaInstagram /></button>
            <button className={styles.iconBtn} aria-label="linkedin"><FaLinkedinIn /></button>
          </div>

          <h4 className={styles.acceptsTitle}>APP SCRIP ACCEPTS</h4>
          <div className={styles.payments}>
            <span className={styles.payBadge}><FaRegCreditCard /> Pay</span>
            <span className={styles.payBadge}>Mastercard</span>
            <span className={styles.payBadge}>Amex</span>
            <span className={styles.payBadge}>Apple Pay</span>
            <span className={styles.payBadge}>UPay</span>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© 2025 Appscrip Assignment | Designed by Deepak</p>
      </div>
    </footer>
  );
}
