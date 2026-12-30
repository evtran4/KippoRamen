import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./navbar/Navbar";

const PATH_TO_ACTIVE: Record<string, "HOME" | "MENU" | "LOYALTY"> = {
  "/":          "HOME",
  "/Menu":      "MENU",
  "/Loyalty":   "LOYALTY",
};

const PAGE_TITLES: Record<string, string> = {
  "/": "Kippo Ramen | Authentic Japanese Cuisine",
  "/menu": "Menu | Kippo Ramen",
  "/contact": "Contact Us | Kippo Ramen",
  "/loyalty": "Loyalty Rewards | Kippo Ramen",
};

export default function Layout() {
  const { pathname } = useLocation();
  const activeLink = PATH_TO_ACTIVE[pathname] ?? "HOME";

  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    document.title = PAGE_TITLES[path] ?? PAGE_TITLES["/"];
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar activeLink={activeLink} />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}
