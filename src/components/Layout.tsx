import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./navbar/Navbar";

const PAGE_TITLES: Record<string, string> = {
  "/": "Kippo Ramen | Authentic Japanese Cuisine",
  "/menu": "Menu | Kippo Ramen",
  "/loyalty": "Loyalty Rewards | Kippo Ramen",
};

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    document.title = PAGE_TITLES[path] ?? PAGE_TITLES["/"];
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}
