"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const ComponentA = () => (
  <motion.div
    key="A"
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 50 }}
    transition={{ duration: 0.3 }}
    className="p-4 bg-blue-200 rounded"
  >
    <h2>Component A</h2>
  </motion.div>
);

const ComponentB = () => (
  <motion.div
    key="B"
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -50 }}
    transition={{ duration: 0.3 }}
    className="p-4 bg-purple-200 rounded"
  >
    <h2>Component B</h2>
  </motion.div>
);

export default function Switcher() {
  const [showA, setShowA] = useState(true);

  return (
    <div className="p-4 overflow-hidden">
      <button
        onClick={() => setShowA(!showA)}
        className="mb-4 px-4 py-2 bg-indigo-600 text-white rounded"
      >
        Switch Component
      </button>

      <AnimatePresence mode="wait">
        {showA ? <ComponentA key="A" /> : <ComponentB key="B" />}
      </AnimatePresence>
    </div>
  );
}
