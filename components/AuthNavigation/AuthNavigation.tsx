"use client";

import css from "./AuthNavigation.module.css";
// import { useAuthStore } from "@/lib/store/authStore";
import Link from "next/link";
// import { useState } from "react";
// import LogoutMessage from "../LogoutMessage/LogoutMessage";

interface AuthNavigationProps {
  onClick: () => void;
}

export default function AuthNavigation({ onClick }: AuthNavigationProps) {
  // Отримуємо поточну сесію та юзера
  //   const { isAuthenticated, user } = useAuthStore();
  //   const [openModal, setOpenModal] = useState(false);

  //   const closeModal = () => setOpenModal(false);

  return (
    <>
      {/* {isAuthenticated ? ( */}
      {/* <ul className={css.wrap}> */}
      {/* <li className={css.info}>
            <div className={css.avatar}>
              <p>{user?.name.slice(0, 1).toUpperCase()}</p>
            </div>
            <p className={css.userName}>{user?.name}</p>
            <div className={css.strip}></div>
            <button
              type="button"
              onClick={() => setOpenModal(true)}
            >
              <svg className={css.icon_svg} width="20" height="20">
                <use xlinkHref="#log-out" />
              </svg>
            </button>
          </li> */}
      {/* </ul> */}
      {/* ) : ( */}
      <ul className={css.wrap}>
        <li className={css.info}>
          <Link
            className={css.nav_link}
            href="/login"
            prefetch={false}
            onClick={onClick}
          >
            <svg className={css.icon_svg} width="20" height="20">
              <use href="/symbol-defs.svg#log-in" />
            </svg>
            Log in
          </Link>
        </li>
        <li className={css.info}>
          <Link
            className={css.btn}
            href="/register"
            prefetch={false}
            onClick={onClick}
          >
            Registration
          </Link>
        </li>
      </ul>
      {/* )} */}
      {/* {openModal && <LogoutMessage onClose={closeModal} />} */}
    </>
  );
}
