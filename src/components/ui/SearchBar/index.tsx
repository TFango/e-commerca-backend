"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../Button";
import styles from "./SearchBar.module.css";

export default function SearchBar() {
  const [product, setProduct] = useState<string>("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (product == "") {
      return;
    }

    router.push(`/search?q=${product}`);
  }

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          className={styles.input}
          type="text"
          placeholder="Encontra tu producto ideal"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />
        <Button type="submit" variant="buscar">Buscar</Button>
      </form>
    </div>
  );
}
