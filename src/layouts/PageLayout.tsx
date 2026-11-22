import { useEffect, useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import NavigationLoader from "../components/loaders/NavigationLoader";
import hideAppLoader from "../utils/hideAppLoader";

export default function PageLayout() {
  const { pathname } = useLocation();
  const [isInTop, setIsInTop] = useState(true);

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      hideAppLoader();
      setIsInTop(false);
      return;
    }
    const handleScroll = () => {
      if (window.scrollY <= 10) {
        setIsInTop(true);
      } else {
        setIsInTop(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <>
      <NavigationLoader />

      <header
        className={`fixed top-0 z-50 w-full h-20 text-foreground border-b transition-all duration-300 ${isInTop ? "border-transparent" : "bg-surface/60 border-border backdrop-blur-md drop-shadow-lg"}`}
      >
        <Navbar />
      </header>

      <main className="">
        <Outlet />
      </main>
    </>
  );
}
