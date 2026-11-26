import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface BackToTopButtonProps {
  onClick: () => void;
}

export function BackToTopButton({ onClick }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onClick}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Kembali ke atas"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#12C200] hover:bg-[#0FA800] text-white shadow-lg shadow-green-600/30 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#12C200]"
        >
          <i className="ri-arrow-up-line text-xl" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
