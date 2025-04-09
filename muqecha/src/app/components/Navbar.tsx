"use client";

import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [navIsOpened, setNavIsOpened] = useState(false);
  const closeNavbar = () => {
    setNavIsOpened(false);
  };

  const toggleNavbar = () => {
    setNavIsOpened((navIsOpened) => !navIsOpened);
  };
  return (
    <>
      <div
        aria-hidden={true}
        onClick={() => {
          closeNavbar();
        }}
        className={`fixed bg-gray-800/40 inset-0 z-30 ${
          navIsOpened ? "lg:hidden" : "hidden lg:hidden"
        }`}
      />
      <header className="sticky top-0 w-full flex items-center text-white h-20 border-b border-b-gray-100 dark:border-b-gray-900 z-40 bg-black dark:bg-gray-950/80 backdrop-filter backdrop-blur-xl">
        <nav className="relative mx-auto lg:max-w-7xl w-full px-5 sm:px-10 md:px-12 lg:px-5 flex gap-x-5 justify-between items-center">
          <div className="flex items-center min-w-max">
            <Link href="/" className="relative flex items-center gap-2.5">
              <span aria-hidden={true} className="flex">
                <svg
                  className="w-10 h-10 text-red-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5-10-5L2 17z" />
                  <path d="M2 12l10 5 10-5-10-5L2 12z" />
                </svg>
              </span>
              <span className="inline-flex text-lg font-bold text-red-500 dark:text-white">
                Muqecha Studios
              </span>
            </Link>
          </div>
          <div
            className={`
          absolute top-full left-0 bg-black dark:bg-gray-950 lg:bg-transparent border-b border-gray-200 dark:border-gray-800 py-8 lg:py-0 px-5 sm:px-10 md:px-12 lg:px-0 lg:border-none w-full lg:top-0 lg:relative lg:w-max lg:flex lg:transition-none duration-300 ease-linear gap-x-6
          ${
            navIsOpened
              ? "visible opacity-100 translate-y-0"
              : "translate-y-10 opacity-0 invisible lg:visible lg:translate-y-0 lg:opacity-100"
          }
          `}
          >
            <ul className="flex flex-col lg:flex-row gap-6 lg:items-center text-white dark:text-gray-300 lg:w-full lg:justify-center">
              <li>
                <Link
                  href="/"
                  className="relative py-2.5 duration-300 ease-linear text-white after:absolute after:w-full after:left-0 after:bottom-0 after:h-px after:rounded-md after:origin-left after:ease-linear after:duration-300 after:scale-x-0 hover:after:scale-x-100 after:bg-red-600"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="relative py-2.5 duration-300 ease-linear  after:absolute after:w-full after:left-0 after:bottom-0 after:h-px after:rounded-md after:origin-left after:ease-linear after:duration-300 after:scale-x-0 hover:after:scale-x-100 after:bg-red-600"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/games"
                  className="relative py-2.5 duration-300 ease-linear  after:absolute after:w-full after:left-0 after:bottom-0 after:h-px after:rounded-md after:origin-left after:ease-linear after:duration-300 after:scale-x-0 hover:after:scale-x-100 after:bg-red-600"
                >
                  Games
                </Link>
              </li>

              <li>
                <Link
                  href="/blogs"
                  className="relative py-2.5 duration-300 ease-linear  after:absolute after:w-full after:left-0 after:bottom-0 after:h-px after:rounded-md after:origin-left after:ease-linear after:duration-300 after:scale-x-0 hover:after:scale-x-100 after:bg-red-600"
                >
                  Blogs
                </Link>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4  lg:min-w-max mt-10 lg:mt-0">
              <Link
                href="/contact"
                className="relative flex justify-center text-white px-6 py-3 before:absolute before:inset-0 before:rounded-lg before:transition before:bg-red-500 dark:before:bg-red-500 dark:text-white hover:before:scale-105"
              >
                <span className="relative">Contact Us</span>
              </Link>
            </div>
          </div>
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => {
                toggleNavbar();
              }}
              aria-label="toggle navbar"
              className="outline-none border-l border-l-white dark:border-l-gray-800 pl-3 relative py-3"
            >
              <span
                aria-hidden={true}
                className={`
              flex h-0.5 w-6 rounded bg-red-500 dark:bg-gray-300 transition duration-300
              ${navIsOpened ? "rotate-45 translate-y-[.324rem]" : ""}
            `}
              ></span>
              <span
                aria-hidden={true}
                className={`
              mt-2 flex h-0.5 w-6 rounded bg-red-500 dark:bg-gray-300 transition duration-300
              ${navIsOpened ? "-rotate-45 -translate-y-[.324rem]" : ""}
              `}
              />
              <span
                aria-hidden={true}
                className={`
              mt-2 flex h-0.5 w-6 rounded bg-red-500 dark:bg-gray-300 transition duration-300
              ${navIsOpened ? "hidden" : ""}
              `}
              />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
