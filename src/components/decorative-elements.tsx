"use client";

import { useEffect, useState } from "react";

export default function DecorativeElements() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Ensure client-side rendering
  }, []);

  if (!isClient) {
    // Avoid rendering during SSR to prevent hydration issues
    return null;
  }

  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/10"
          style={{
            width: `${Math.random() * 100 + 50}px`, // Random size between 50px and 150px
            height: `${Math.random() * 100 + 50}px`, // Random size between 50px and 150px
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5, // Random opacity between 0 and 0.5
          }}
        />
      ))}
    </>
  );
}
