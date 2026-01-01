import { motion } from 'framer-motion';
import { Smartphone, Download } from 'lucide-react';

const MobileAppCard = () => {
  return (
    <motion.div 
      className="bento-card bg-gradient-to-br from-sky-50 to-indigo-50 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
    >
      {/* Illustration */}
      <div className="absolute -right-4 -bottom-4 opacity-20">
        <Smartphone className="w-24 h-24 text-primary" />
      </div>
      
      <div className="relative">
        <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center mb-3">
          <span className="text-xl">📱</span>
        </div>
        
        <h3 className="text-base font-bold text-foreground mb-1">
          Sync anywhere with<br />GrowTrack Mobile
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Download now, sync later!
        </p>

        <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity">
          <Download className="w-4 h-4" />
          Download App
        </button>
      </div>
    </motion.div>
  );
};

export default MobileAppCard;
