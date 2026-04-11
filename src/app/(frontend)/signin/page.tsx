"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import styles from "./Signin.module.css";

export default function SignInPage() {
  const [stage, setStage] = useState<"email" | "code">("email");
  const [email, setEmail] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [error, setError] = useState<string>("");
  const auth = useAuth();

  const sendEmail = auth?.sendEmail;
  const checkCode = auth?.checkCode;

  const router = useRouter();

  async function handleSubmit(e: any) {
    e.preventDefault();

    if (stage == "email") {
      await sendEmail!(email);
      setStage("code");
    } else {
      try {
        await checkCode!(email, code);
        router.push("/");
      } catch (err) {
        setError("Código inválido");
      }
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          {stage == "email" ? "Ingresar" : "Código"}
        </h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          {stage == "email" && (
            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input
                className={styles.input}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          )}
          {stage == "code" && (
            <div className={styles.field}>
              <input
                className={styles.input}
                type="text"
                placeholder="12345"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <p className={styles.hint}>Te enviamos un código a tu mail</p>
            </div>
          )}

          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.btn}>
            {stage == "email" ? "Continuar" : "Ingresar"}
          </button>
        </form>
      </div>
    </main>
  );
}
