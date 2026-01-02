import { motion } from 'framer-motion';
import { Footprints, MapPin, Clock, Flame } from 'lucide-react';

const WeatherMoodCard = () => {
  // Walking activity data
  const walking = {
    steps: 6542,
    distance: '4.2 km',
    duration: '52 min',
    calories: 285,
    message: 'Great progress today! 🚶',
  };

  return (
    <motion.div
      className="bento-card bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      {/* Background decoration */}
      <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-green-300 to-emerald-400 rounded-full opacity-30 blur-xl" />

      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Walking Details</p>
            <div className="flex items-center gap-2">
              <Footprints className="w-8 h-8 text-emerald-500" />
              <span className="text-3xl font-bold text-foreground">{walking.steps.toLocaleString()}</span>
            </div>
          </div>
          <span className="text-4xl">🚶</span>
        </div>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{walking.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{walking.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{walking.calories} cal</span>
          </div>
        </div>

        <p className="text-xs font-medium text-foreground bg-white/60 rounded-lg px-2.5 py-1.5">
          {walking.message}
        </p>
      </div>
    </motion.div>
  );
};

export default WeatherMoodCard;
