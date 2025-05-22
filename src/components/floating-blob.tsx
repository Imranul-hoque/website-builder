"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingBlobs() {
  const [blobs, setBlobs] = useState<
    { id: number; width: number; height: number; top: string; left: string }[]
  >([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This ensures the code only runs on the client
    setIsClient(true);

    const newBlobs = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      width: Math.random() * 100 + 50, // Ensuring blobs are at least 50px wide
      height: Math.random() * 100 + 50, // Ensuring blobs are at least 50px tall
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
    }));
    setBlobs(newBlobs);
  }, []);

  if (!isClient) {
    // Return null during SSR to avoid hydration mismatch
    return null;
  }

  return (
    <>
      {blobs.map((blob) => (
        <motion.div
          key={blob.id}
          className="absolute rounded-full bg-primary/20 backdrop-blur-md"
          style={{
            width: blob.width,
            height : blob.height,
            top: blob.top,
            left: blob.left,
          }}
          animate={{
            x: [0, 10, -10, 0], // Smooth left and right movement
            y: [0, -10, 10, 0], // Smooth up and down movement
          }}
          transition={{
            repeat: Infinity, // Loops the animation
            duration: 10, // Duration of each animation cycle
            ease: "easeInOut", // Adds ease to the animation for smoothness
          }}
          initial={{ x: 0, y: 0 }} // Starts from the center
          whileHover={{ scale: 1.1 }} // Optional: adds a hover effect for interaction
        />
      ))}
    </>
  );
}
