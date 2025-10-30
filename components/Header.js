// components/Header.js
import styles from "../styles/Header.module.css";
import { FaSearch, FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>

       
        <div className={styles.topRow}>
            <div className={styles.logoArea}>
            <img src="/images/Vector.jpg" alt="Logo" className={styles.logoIcon} />
                <span className={styles.logoText}>LOGO</span> 
            </div>

          <div className={styles.icons}>
            <FaSearch />
            <FaHeart />
            <FaShoppingBag />
            <FaUser />
            <span className={styles.lang}>ENG ▾</span>
          </div>
        </div>

        {/* Bottom Row: Centered navigation */}
        <nav className={styles.nav}>
          <a href="#">SHOP</a>
          <a href="#">SKILLS</a>
          <a href="#">STORIES</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT US</a>
        </nav>
      </div>
    </header>
  );
}
