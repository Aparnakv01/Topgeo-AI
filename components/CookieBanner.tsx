"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("topgeo-cookies")) {
        const t = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(t);
      }
    } catch {}
  }, []);

  const accept = (value: "all" | "essential") => {
    try {
      localStorage.setItem("topgeo-cookies", value);
    } catch {}
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#0B1020]/95 p-4 shadow-card backdrop-blur-xl md:p-5"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-grad-primary text-white">
                <Cookie className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-white">
                  We use cookies to make TopGEO better.
                </p>
                <p className="text-xs text-white/55">
                  Essential cookies keep the app running. Analytics cookies help
                  us improve.
                </p>
              </div>
            </div>
            <div className="ml-auto flex flex-shrink-0 items-center gap-2">
              <button
                onClick={() => accept("essential")}
                className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/5"
              >
                Essential only
              </button>
              <button
                onClick={() => accept("all")}
                className="rounded-full bg-grad-primary px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
              >
                Accept all
              </button>
              <button
                onClick={() => setVisible(false)}
                aria-label="Dismiss"
                className="rounded-full p-1.5 text-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
