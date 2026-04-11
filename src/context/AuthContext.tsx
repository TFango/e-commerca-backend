"use client";

import { createContext, useContext } from "react";
import useSWR, { mutate as globalMutate } from "swr";
import { useRouter } from "next/navigation";

type Auth = {
  user: { id: string; email: string } | null;
  isLoading: boolean;
  login: (arg0: string) => void;
  sendEmail: (arg0: string) => void;
  checkCode: (email: string, code: string) => void;
  logout: () => void;
};
const AuthContext = createContext<Auth | null>(null);

const fetcher = async (url: string) => {
  const token = localStorage.getItem("token");

  return fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  }).then((res) => res.json());
};

export function AuthProvider({ children }: any) {
  const router = useRouter();
  const {
    data: user,
    isLoading,
    mutate,
  } = useSWR(() => {
    const token = localStorage.getItem("token");
    return token ? "/api/me" : null;
  }, fetcher);
  console.log("user:", user);

  async function login(token: string) {
    localStorage.setItem("token", token);

    window.location.href = "/";
  }

  async function sendEmail(email: string) {
    if (!email) {
      return;
    }

    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    console.log(data.code);
  }

  async function checkCode(email: string, code: string) {
    if (!email || !code) {
      return;
    }

    const res = await fetch("/api/auth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });

    if (!res.ok) {
      throw new Error("Código inválido");
    }

    const data = await res.json();

    login(data.token);
  }

  async function logout() {
    localStorage.removeItem("token");
    mutate(undefined);
    router.push("/");
  }

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, sendEmail, checkCode, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
