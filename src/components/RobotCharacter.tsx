import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RobotCharacterProps {
  isSpeaking: boolean;
  imagePath: string;
}

const RobotCharacter: React.FC<RobotCharacterProps> = ({ isSpeaking, imagePath }) => {
  return (
    <div className="main-character-container">
      <motion.div
        animate={{
          scale: isSpeaking ? [1, 1.05, 1] : 1,
          y: isSpeaking ? [0, -10, 0] : 0
        }}
        transition={{
          repeat: isSpeaking ? Infinity : 0,
          duration: 0.5
        }}
        style={{ position: 'relative' }}
      >
        <img src={imagePath} alt="Magic Robot" className="robot-image" />
        
        {isSpeaking && (
          <AnimatePresence>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0], 
                  scale: [0.5, 2, 0.5],
                  x: (i - 1) * 40,
                  y: -100 - (i * 20)
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 1, 
                  delay: i * 0.3 
                }}
                style={{
                  position: 'absolute',
                  top: '20%',
                  left: '45%',
                  background: 'rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(5px)',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  zIndex: -1
                }}
              />
            ))}
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  );
};

export default RobotCharacter;
