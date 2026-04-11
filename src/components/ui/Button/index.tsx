import { ReactNode } from "react";
import Link from "next/link";
import styles from "./Button.module.css";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: "submit" | "button" | "reset";
  variant?: "buscar" | "secondary" | "danger" | "comprar";
  href?: string;
};

export default function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = `${styles.btn} ${styles[variant]}`;

  if (props.href) {
    return (
      <Link href={props.href} className={className}>
        {props.children}
      </Link>
    );
  }

  return (
    <button className={className} type={props.type} onClick={props.onClick}>
      {props.children}
    </button>
  );
}
