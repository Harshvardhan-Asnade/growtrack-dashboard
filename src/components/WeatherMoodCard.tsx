import { motion } from 'framer-motion';
import { Sun, Cloud, Droplets, Wind } from 'lucide-react';

const WeatherMoodCard = () => {
  // This could be connected to a real weather API
  const weather = {
    temp: 22,
    condition: 'Sunny',
    humidity: 45,
    wind: '12 km/h',
    message: 'Perfect day for your morning run! 🏃',
  };

  return (
    <motion.div 
      className="bento-card bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      {/* Sun decoration */}
      <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full opacity-30 blur-xl" />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Today's Weather</p>
            <div className="flex items-center gap-2">
              <Sun className="w-8 h-8 text-amber-500" />
              <span className="text-3xl font-bold text-foreground">{weather.temp}°C</span>
            </div>
          </div>
          <span className="text-4xl">☀️</span>
        </div>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{weather.wind}</span>
          </div>
          <div className="flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{weather.humidity}%</span>
          </div>
        </div>

        <p className="text-xs font-medium text-foreground bg-white/60 rounded-lg px-2.5 py-1.5">
          {weather.message}
        </p>
      </div>
    </motion.div>
  );
};

export default WeatherMoodCard;
