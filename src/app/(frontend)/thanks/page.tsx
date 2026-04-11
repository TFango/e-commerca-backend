import Link from "next/link";
import styles from "./Thanks.module.css";

export default function ThanksPage() {
  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <span className={styles.icon}>✓</span>
        <h1 className={styles.title}>¡Gracias por tu compra!</h1>
        <p className={styles.subtitle}>Tu pago fue procesado correctamente.</p>
        <Link href="/" className={styles.link}>Volver al inicio</Link>
      </div>
    </main>
  );
}
