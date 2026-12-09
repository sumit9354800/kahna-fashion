"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useUI } from "@/store/ui";

export function Toast() {
  const toast = useUI((s) => s.toast);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm text-white shadow-lift">
            <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
