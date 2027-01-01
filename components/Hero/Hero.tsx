import Link from "next/link";
import Container from "../Container/Container";
import css from "./Hero.module.css";
import Image from "next/image";
import girl from "../../public/girl.png";

export default function Hero() {
  return (
    <Container className={css.hero}>
      <div className={css.hero_content}>
        <h1>
          Unlock your potential with the best <span>language</span>&#32; tutors
        </h1>
        <p>
          Embark on an Exciting Language Journey with Expert Language Tutors:
          Elevate your language proficiency to new heights by connecting with
          highly qualified and experienced tutors.
        </p>
        <Link href="/teachers" className={css.hero_btn}>
          Get started
        </Link>
      </div>
      <div className={css.hero_image}>
        <Image
          src={girl}
          alt="Hero image"
          width={339}
          height={339}
          loading="eager"
        />
        <div className={css.laptop}></div>
        <div className={css.apple}></div>
      </div>
    </Container>
  );
}
