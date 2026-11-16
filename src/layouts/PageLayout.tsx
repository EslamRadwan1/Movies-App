import { useLayoutEffect } from "react";
import { Outlet, useParams } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";

export default function PageLayout() {
  const { pathname } = useParams();

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);
  return (
    <>
      <header className="fixed top-0 z-50 w-full h-20 bg-surface/90 text-foreground border-b border-border backdrop-blur-xl drop-shadow-md">
        <Navbar />
      </header>

      <main className="pt-20">
        <Outlet />
      </main>
    </>
  );
}
