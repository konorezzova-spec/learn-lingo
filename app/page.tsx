import Header from "@/components/Header/Header";
import css from "./page.module.css";
import Hero from "@/components/Hero/Hero";
import Benefits from "@/components/Benefits/Benefits";

export default function Home() {
  return (
    <>
      <Header />
      <main className={css.main}>
        <Hero />
        <Benefits />
      </main>
    </>
  );
}
