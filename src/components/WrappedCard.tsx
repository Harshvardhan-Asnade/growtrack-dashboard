import { motion } from 'framer-motion';
import { Gift, Eye } from 'lucide-react';

const WrappedCard = () => {
  const year = new Date().getFullYear();

  return (
    <motion.div 
      className="bento-card bg-gradient-to-br from-violet-500/10 via-card to-fuchsia-500/10 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      {/* Decorative elements */}
      <div className="absolute top-2 right-2 text-2xl">🎁</div>
      <div className="absolute bottom-2 left-2 text-lg opacity-50">✨</div>
      
      <div className="text-center py-2">
        <div className="w-12 h-12 mx-auto mb-2 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg">
          <Gift className="w-6 h-6 text-white" />
        </div>
        
        <p className="text-xs text-muted-foreground mb-1">Your Year in Review</p>
        <h3 className="text-xl font-bold text-foreground mb-1">Habits Wrapped</h3>
        <p className="text-3xl font-extrabold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
          {year}
        </p>

        <button className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity">
          <Eye className="w-4 h-4" />
          View
        </button>
      </div>
    </motion.div>
  );
};

export default WrappedCard;
