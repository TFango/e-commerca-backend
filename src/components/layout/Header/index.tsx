"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./Header.module.css";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const auth = useAuth();
  const user = auth?.user;
  const isLogged = user != null;
  const [isOpen, setIsOpen] = useState(false);
  const logout = auth?.logout;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/">
          <Image
            src="/logo/Logo.svg"
            alt="logo"
            width={120}
            height={40}
            className={styles.logo}
          />
        </Link>

        <button className={styles.btn} onClick={() => setIsOpen(!isOpen)}>
          <Image
            src="/logo/Burguer.svg"
            alt=""
            className={styles.burguer}
            width={40}
            height={40}
          />
        </button>
      </div>

      {isOpen && (
        <div className={styles.menu}>
          <button
            className={`${styles.btn} ${styles.closeBtn}`}
            onClick={() => setIsOpen(false)}
          >
            X
          </button>
          <div className={styles.menuLinks}>
            {!isLogged && <Link href="/signin">Ingresar</Link>}
            {isLogged && <Link href="/profile">Mi cuenta</Link>}
            <Link href="/search">Buscar</Link>
          </div>

          <div className={styles.menuFooter}>
            {isLogged && <p>{user?.email}</p>}
            {isLogged && (
              <button className={styles.logoutBtn} onClick={logout}>
                Cerrar sesion
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
