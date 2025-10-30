// components/SortBar.js
import styles from "../styles/SortBar.module.css";
{/* <SortBar /> */}

export default function SortBar() {
  return (
    <div className={styles.sortBar}>
      <label htmlFor="sort">RECOMMENDED</label>
      <select id="sort">
        <option>Recommended</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
      </select>
    </div>
  );
}
