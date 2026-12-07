"use client";

import { preconnect } from "react-dom";

// Posters come from TMDB's image CDN: open the connection while the feed data is still loading.
export function ImagePreconnect() {
  preconnect("https://image.tmdb.org");
  return null;
}
