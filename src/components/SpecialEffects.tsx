import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EffectProps {
  type: 'stars' | 'bubbles' | 'none';
}

const SpecialEffects: React.FC<EffectProps> = ({ type }) => {
  const [items, setItems] = useState<{ id: number; left: string; duration: number }[]>([]);

  useEffect(() => {
    if (type !== 'none') {
      const newItems = Array.from({ length: 20 }).map((_, i) => ({
        id: Math.random(),
        left: `${Math.random() * 100}%`,
        duration: 2 + Math.random() * 3
      }));
      setItems(newItems);
      const timer = setTimeout(() => setItems([]), 5000); // Clear after 5s
      return () => clearTimeout(timer);
    }
  }, [type]);

  return (
    <div className="ui-action-overlay">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: '110vh', opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: item.duration, ease: 'linear' }}
            style={{
              position: 'absolute',
              left: item.left,
              fontSize: type === 'stars' ? '24px' : '32px',
            }}
          >
            {type === 'stars' ? '⭐' : '🫧'}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default SpecialEffects;
