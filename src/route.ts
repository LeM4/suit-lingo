import { useEffect, useState } from "react";

export type Route = "guide" | "colours";

export const COLOURS_HREF = "#/colours";

const read = (): Route => (window.location.hash.startsWith(COLOURS_HREF) ? "colours" : "guide");

/*
  Two pages in one file. The colour page lives at #/colours; every other hash is a section
  of the guide. Hash routing keeps the build a single HTML file that also works offline.
*/
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(read);

  useEffect(() => {
    const onHash = () => setRoute(read());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (route === "colours") {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // Arriving on the guide from the colour page: the target section only exists now, so scroll to it by hand.
    const id = window.location.hash.slice(1);
    if (!id || id.startsWith("/")) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, [route]);

  return route;
}
