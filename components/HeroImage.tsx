"use client";
import { motion } from "framer-motion";

export default function HeroImage() {
  return (
    <motion.div
      initial={{ scale: 1.1, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="h-56 relative overflow-hidden"
    >
      <img
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <h1 className="absolute bottom-4 left-4 text-2xl font-bold">
        Interactive Calendar
      </h1>
    </motion.div>
  );
}
