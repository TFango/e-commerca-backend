import ProductCard from "@/components/ui/ProductCard";
import SearchBar from "@/components/ui/SearchBar";
import Link from "next/link";
import styles from "./Search.module.css";

export default async function SearchPage({ searchParams }) {
  const { q, offset = "0", limit = "10" } = await searchParams;

  const url = new URL("/api/search", process.env.NEXT_PUBLIC_API_URL);
  url.searchParams.set("q", q);
  url.searchParams.set("offset", String(offset));
  url.searchParams.set("limit", String(limit));

  const res = await fetch(url);
  const data = await res.json();

  return (
    <main className={styles.main}>
      <SearchBar />

      <section className={styles.container}>
        <p className={styles.resultCount}>Se encontraron: {data.hits.length}</p>
        <div className={styles.grid}>
          {data.hits.map((e) => (
            <ProductCard
              key={e.objectID}
              id={e.objectID}
              title={e.name}
              price={e.price}
            />
          ))}
        </div>

        <div className={styles.pagination}>
          {offset != "0" && (
            <Link
              href={`/search?q=${q}&offset=${Number(offset) - Number(limit)}&limit=${limit}`}
            >
              Anterior
            </Link>
          )}
          <Link
            href={`/search?q=${q}&offset=${Number(offset) + Number(limit)}&limit=${limit}`}
          >
            Siguiente
          </Link>
        </div>
      </section>
    </main>
  );
}
