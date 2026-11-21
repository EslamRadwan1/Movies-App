import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function NavigationLoader() {
  const {pathname} = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Start Loading
    setIsLoading(true);
    setProgress(20);

    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 90) return prevProgress;
        return prevProgress + 10;
      });
    }, 100);

    // Finish Loading
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      setTimeout(() => {
        setIsLoading(false);
        setProgress(0);
      }, 200);
    }, 500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [pathname]);

  if (!isLoading) return null;

  return (
    <div
      className="fixed top-0 inset-0 z-9999 h-1 bg-primary transition-all duration-200"
      style={{ width: `${progress}%` }}
    ></div>
  );
}