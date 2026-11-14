import { useLayoutEffect } from "react";
import { Outlet, useParams } from "react-router-dom";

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
      <header></header>

      <main>
        <Outlet />
      </main>
    </>
  );
}
