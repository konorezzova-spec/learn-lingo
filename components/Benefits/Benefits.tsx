"use client";

import Container from "@/components/Container/Container";
import css from "./Benefits.module.css";
import { useEffect, useRef, useState } from "react";

export default function Benefits() {
  const containerRef = useRef(null);

  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });
  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const observer = new ResizeObserver(entries => {
      const { width, height } = entries[0].target.getBoundingClientRect();

      setSize({ width, height });
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);
  return (
    <Container>
      <div className={css.container} ref={containerRef}>
        {size.width > 0 && size.height > 0 && (
          <svg
            className={css.border}
            viewBox={`0 0 ${size.width} ${size.height}`}
            preserveAspectRatio="none"
          >
            <rect
              x="1"
              y="1"
              width={size.width - 2}
              height={size.height - 2}
              rx="18"
              fill="none"
              stroke="var(--main)"
              strokeWidth="1.5"
              strokeDasharray="15 15"
            />
          </svg>
        )}
        <ul className={css.list}>
          <li className={css.item}>
            <p className={css.number}>32,000 +</p>
            <p className={css.text}>Experienced tutors</p>
          </li>
          <li className={css.item}>
            <p className={css.number}>300,000 +</p>
            <p className={css.text}>5-star tutor reviews</p>
          </li>
          <li className={css.item}>
            <p className={css.number}>120 +</p>
            <p className={css.text}>Subjects taught</p>
          </li>
          <li className={css.item}>
            <p className={css.number}>200 +</p>
            <p className={css.text}>Tutor nationalities</p>
          </li>
        </ul>
      </div>
    </Container>
  );
}
