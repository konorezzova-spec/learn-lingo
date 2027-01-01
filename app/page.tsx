import Header from "@/components/Header/Header";
import css from "./page.module.css";

export default function Home() {
  return (
    <>
      <Header />
      <main className={css.main}>Home</main>
    </>
  );
}
