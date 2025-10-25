import { motion, AnimatePresence } from "framer-motion";
import ButtonCustom from "./button-custom";
import type { IModalProps } from "../../constants/interfaces";
import { useEffect } from "react";

export default function ModalCustom({
  title,
  description,
  open,
  size = "md",
  onClose,
  children,
  buttons = [],
  isLoading = false,
}: IModalProps) {
  const sizeMap = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "5xl": "max-w-5xl",
  };

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0" onClick={onClose} />
          <motion.div
            initial={{ y: -40, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`relative overflow-hidden bg-white rounded-2xl shadow-lg w-full ${sizeMap[size]}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {isLoading && (
                <div className="bg-black/10 absolute inset-0 m-0 z-20 flex items-center justify-center">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="w-8 h-8 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
                  </div>
                </div>
              )}
              <h2 className="text-lg font-semibold">{title}</h2>
              {description && <p className="text-sm mt-2">{description}</p>}
              {children && (
                <div className="mt-4" onClick={(e) => e.stopPropagation()}>
                  {children}
                </div>
              )}
              <div className="flex justify-end gap-2 mt-6">
                {buttons.map((btn, i) => (
                  <motion.div
                    key={i}
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <ButtonCustom
                      label={btn.label}
                      onClick={btn.onClick}
                      size={btn.size}
                      color={btn.color}
                      variant={btn.variant}
                      icon={btn.icon}
                      disabled={btn.disabled}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
