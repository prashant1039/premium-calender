"use client";
import { motion } from "framer-motion";

export default function DayCell({ date, onClick, isSelected, isInRange }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => onClick(date)}
      className={`p-3 text-center rounded-xl cursor-pointer transition-all
      ${
        isSelected
          ? "bg-blue-500 text-white shadow-lg"
          : isInRange
          ? "bg-blue-300 text-black"
          : "bg-white/10 hover:bg-white/20"
      }`}
    >
      {date.getDate()}
    </motion.div>
  );
}
