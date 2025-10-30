// components/ProductCard.js
import styles from "../styles/ProductCard.module.css";
import { FiHeart } from "react-icons/fi";

export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        {/* Product Labels */}
        {product.isNew && <span className={styles.newLabel}>NEW PRODUCT</span>}
        {product.isOutOfStock && (
          <span className={styles.outOfStock}>OUT OF STOCK</span>
        )}

        <img
          className={styles.cardImage}
          src={`/images/${product.imageFileName}`}
          alt={product.name}
        />
        <button className={styles.heartButton}>
          <FiHeart size={18} />
        </button>
      </div>

      <div className={styles.cardBody}>
        <p className={styles.productName}>{product.name}</p>
        <p className={styles.priceText}>
          <a href="#"><u>Sign in</u></a> or Create an account to see pricing
        </p>
      </div>
    </div>
  );
}
