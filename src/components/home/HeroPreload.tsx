"use client";

/*
  The hero's poster is the largest paint on the page, and the browser only
  learns about it when it parses the <video> element — late in the document.
  The preload link is hoisted into the head by React, so the download starts
  while the rest of the page is still being parsed, which is what the largest
  paint waits on.

  It is a separate file from the still frame because the poster is served
  straight from /public: the <video> element cannot use the optimizer, and the
  still frame cannot be the poster because it is a separate element.
*/
export function HeroPreload() {
  return (
    <link
      rel="preload"
      as="image"
      href="/images/hero-poster.webp"
      type="image/webp"
      fetchPriority="high"
    />
  );
}
