import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.links}>
          <Link href="/signin">Ingresar</Link>
          <Link href="/profile">Mi perfil</Link>
          <Link href="/search">Buscar</Link>
          <Link href="/logout">Logout</Link>
        </div>

        <div className={styles.social}>
          <p>Redes</p>
          <Link href="/">My E-commerce</Link>
          <Link href="/">Instagram</Link>
        </div>

        <p className={styles.copy}>©2026 ema</p>
      </div>
    </footer>
  );
}
