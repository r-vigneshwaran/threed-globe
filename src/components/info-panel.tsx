"use client";
import { motion } from "framer-motion";
import { ExchangeNode } from "../types/data";

export default function InfoPanel({
  exchange,
  onClose,
}: {
  exchange: ExchangeNode | null;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ x: 400 }}
      animate={{ x: exchange ? 0 : 400 }}
      transition={{ type: "spring", stiffness: 220, damping: 25 }}
      className="absolute right-0 top-0 h-full w-80 bg-[#0b0f19] shadow-xl border-l border-gray-700 text-white p-4"
    >
      {exchange && (
        <>
          <div className="flex justify-between items-center border-b pb-2 mb-4">
            <h2 className="text-lg font-semibold">{exchange.exchange}</h2>
            <button
              className="text-gray-300 hover:text-white text-xl"
              onClick={onClose}
            >
              ✕
            </button>
          </div>

          <div className="space-y-3">
            <p>
              <span className="text-gray-400">Location: </span>
              {exchange.region}
            </p>

            <p>
              <span className="text-gray-400">Cloud Provider: </span>
              {exchange.provider}
            </p>
          </div>
        </>
      )}
    </motion.div>
  );
}
