
import "./App.css";
import  { useState } from "react";
import { X, Menu, ArrowUpRight } from "lucide-react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Best sellers", href: "#best-sellers" },
    { name: "Contact", href: "#contact" },
    { name: "Log In", href: "#login" },
  ];

  return (
    <main className="min-h-screen bg-white p-3 sm:p-5 lg:p-8">
      <div className="mx-auto w-full max-w-[1400px] bg-[var(--cream)]">

        {/* HEADER */}
        <header
          id="home"
          className="relative z-50 flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12"
        >
          <a
            className="flex-1 text-3xl font-light"
            href="#home"
          >
            Lao<span className="font-bold">ra</span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden flex-1 items-center justify-center gap-5 text-[11px] uppercase tracking-widest lg:flex xl:gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`whitespace-nowrap transition hover:opacity-50 ${
                  link.name === "Log In" ? "font-bold" : ""
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="flex items-center justify-center lg:hidden"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          {/* Mobile Navigation */}
          {menuOpen && (
            <nav
              id="mobile-navigation"
              className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-black/10 bg-[var(--cream)] px-6 py-7 text-sm uppercase tracking-widest shadow-lg lg:hidden"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transition hover:opacity-50 ${
                    link.name === "Log In" ? "font-bold" : ""
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          )}
        </header>

        {/* HERO SECTION */}
        <section
          id="about"
          className="flex flex-col items-center gap-8 px-5 py-10 sm:px-8 md:gap-5 lg:flex-row lg:px-16 lg:py-16"
        >

          {/* PRODUCT DISPLAY */}
          <div className="flex min-h-[390px] w-full flex-1 items-center justify-center sm:min-h-[440px] lg:min-h-[520px]">

            {/* Bottle */}
            <div className="relative bg-[linear-gradient(90deg,#c9cbd0_0%,#f7f7f8_17%,#fff_49%,#e4e5e8_82%,#c8c9ce_100%)] h-[350px] w-[140px] shrink-0 shadow-xl [clip-path:polygon(0_0,100%_0,94%_84%,87%_88%,87%_100%,13%_100%,13%_88%,6%_84%)] sm:h-[390px] sm:w-[155px] lg:h-[420px] lg:w-[165px]">

              {/* Bottle top */}
              <div className="h-10 w-full rounded-t-lg border-b-[5px] border-b-[#d5d6da] shadow-[inset_0_3px_5px_rgba(255,255,255,0.9)] sm:h-12" />

              {/* Brand */}
              <div className="absolute top-[145px] flex w-full flex-col items-center gap-px tracking-[2px] text-[#15141a] sm:top-[165px] lg:top-[178px]">
                <strong>ORIGINAL</strong>
                <span>LAORA</span>
              </div>

              {/* Product details */}
              <div className="absolute bottom-[85px] flex w-full flex-col items-center gap-[2px] tracking-[2px] text-[#15141a]">
                <span className="text-[10px] sm:text-xs">
                  100% NATURAL
                </span>
                <strong className="text-sm">12.OZ</strong>
              </div>

              {/* Bottle base details */}
              <div className="absolute bottom-[30px] left-[17px] h-[20px] w-[calc(100%-34px)] bg-[linear-gradient(90deg,#aeb0b5,#f8f8f8_22%,#d6d7da_78%,#aeb0b5)]" />

              <div className="absolute bottom-0 left-[17px] h-[20px] w-[calc(100%-34px)] bg-[linear-gradient(90deg,#aeb0b5,#f8f8f8_22%,#d6d7da_78%,#aeb0b5)]" />

            </div>
          </div>

          {/* HERO CONTENT */}
          <div className="my-5 w-full flex-1 p-2 sm:p-5 lg:my-10">

            <div className="text-xs font-light uppercase tracking-[3px]">
              Women beauty
            </div>

            <h1 className="py-5 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Discover the Beauty
              <br className="hidden sm:block" />
              <span className="sm:whitespace-nowrap">
                Within
              </span>
            </h1>

            <p className="max-w-[450px] pb-7 text-sm leading-7 text-[#55545a] sm:text-base">
              Thoughtfully made beauty essentials that bring out your natural
              glow. Simple ingredients, considered care, and a little everyday
              luxury.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">

              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-[var(--ink)] px-7 py-3 text-sm text-white transition duration-300 hover:-translate-y-1 hover:bg-[var(--ink)]/80 sm:px-10"
              >
                Shop now
                <ArrowUpRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => setShowInfo((prev) => !prev)}
                aria-expanded={showInfo}
                className="rounded-full border border-[var(--ink)] px-7 py-3 text-sm text-[var(--ink)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--ink)] hover:text-white sm:px-10"
              >
                {showInfo ? "Hide info" : "More info"}
              </button>

            </div>

            {/* MORE INFO */}
            {showInfo && (
              <div className="mt-5 max-w-[400px] border-l-2 border-l-[var(--ink)] bg-white p-3 text-[var(--ink)]">
                <strong>Beauty, kept simple.</strong>

                <p className="py-2 text-sm leading-6">
                  Explore a thoughtful daily-care range made to fit
                  effortlessly into your routine.
                </p>
              </div>
            )}

          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col items-center justify-between gap-4 px-5 py-8 text-sm bg-white text-[var(--ink)] sm:flex-row sm:px-8 lg:px-16">

          <div>
            Laora © {new Date().getFullYear()}. All rights reserved.
          </div>

          <a
            href="mailto:hello@laora.com"
            className="flex items-center gap-1 transition hover:opacity-50"
          >
            Say Hello
            <ArrowUpRight size={17} />
          </a>

        </footer>

      </div>
    </main>
  );
}

export default App;