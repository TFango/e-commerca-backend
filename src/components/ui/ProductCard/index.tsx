import styles from "./ProductCard.module.css";
import Link from "next/link";

type PropsCard = {
  id: string;
  title: string;
  price: number;
};

export default function ProductCard(props: PropsCard) {
  return (
    <Link href={`/item/${props.id}`} className={styles.card}>
      <div className={styles.info}>
        <p className={styles.title}>{props.title}</p>
        <p className={styles.price}>${props.price}</p>
      </div>
    </Link>
  );
}
