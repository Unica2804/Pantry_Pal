import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const BoltBadge: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
      className="fixed bottom-4 right-4 z-50"
    >
      <motion.a
        href="https://bolt.new"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-3 py-2 rounded-full shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 text-sm font-medium border border-violet-500/30 backdrop-blur-sm"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="bg-white/20 p-1 rounded-full"
        >
          <Zap className="w-3 h-3 text-yellow-300" fill="currentColor" />
        </motion.div>
        <span className="hidden sm:inline">Built with</span>
        <span className="font-bold">Bolt.new</span>
        <motion.div
          className="w-1 h-1 bg-green-400 rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.a>
    </motion.div>
  );
};

export default BoltBadge;