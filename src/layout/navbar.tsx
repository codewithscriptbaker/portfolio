import { useMemo, useState, type MouseEvent } from "react";
import Link from "next/link";

import { AnimatePresence, motion } from "framer-motion";

import MenuLogo from "@/components/utility/menu-button";
import ThemeSwitch from "@/components/utility/theme-switch";
import AnimatedLogo from "@/animation/animated-logo";
import MobileMenu from "@/components/utility/mobile-menu";
import { classNames } from "@/utility/classNames";
import { scrollToSection, useActiveSection } from "@/hooks/useActiveSection";

export type NavbarRoute = {
  title: string;
  href: string;
};

export type NavbarRoutes = NavbarRoute[];

export interface NavbarProps {
  routes: NavbarRoutes;
}

export default function Navbar(props: NavbarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionIds = useMemo(
    () => props.routes.map((route) => route.href.replace(/^#/, "")),
    [props.routes],
  );
  const activeId = useActiveSection(sectionIds);

  const toggleModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollToSection(href);
  };

  const primaryRoutes = props.routes.filter(
    (route) => route.href !== "#home" && route.href !== "#contact",
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-6 sm:h-[5rem] sm:px-10 md:px-14 lg:px-16">
        <Link
          href="/#home"
          onClick={(event) => handleNavClick(event, "#home")}
          className="flex shrink-0 items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label="CleanCraft home"
        >
          <div className="relative h-10 w-10 sm:h-11 sm:w-11">
            <AnimatedLogo />
          </div>
          <span className="text-xl font-semibold tracking-[-0.03em] text-foreground">
            CleanCraft
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          <ul className="flex items-center gap-1">
            {primaryRoutes.map((_link) => {
              const isActive = activeId === _link.href.replace(/^#/, "");
              return (
                <li key={_link.href}>
                  <a
                    href={_link.href}
                    onClick={(event) => handleNavClick(event, _link.href)}
                    className={classNames(
                      isActive
                        ? "text-accent"
                        : "text-zinc-600 hover:text-foreground dark:text-zinc-300 dark:hover:text-foreground",
                      "relative inline-flex px-3.5 py-2 text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    )}
                  >
                    {_link.title}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ml-4 flex items-center gap-3">
            <ThemeSwitch />
            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, "#contact")}
              className="inline-flex items-center rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Contact
            </a>
          </div>
        </nav>

        <AnimatePresence>
          <div className="flex items-center gap-2 xl:hidden">
            <ThemeSwitch />
            <MenuLogo open={isModalOpen} toggle={toggleModal} />
          </div>
        </AnimatePresence>
      </div>

      <MobileMenu
        routes={props.routes}
        openMenu={isModalOpen}
        setOpenMenu={setIsModalOpen}
        activeId={activeId}
      />
    </header>
  );
}
