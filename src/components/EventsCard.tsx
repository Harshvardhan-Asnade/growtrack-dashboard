import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowUpRight } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  date: string;
  distance?: string;
  time: string;
  color: string;
}

const events: Event[] = [
  { 
    id: '1', 
    title: 'Running Competition', 
    date: '31 Dec', 
    distance: '20miles', 
    time: '09:00',
    color: 'from-orange-400 to-amber-400'
  },
  { 
    id: '2', 
    title: 'DSA Workshop', 
    date: '2 Jan', 
    time: '14:00',
    color: 'from-blue-400 to-cyan-400'
  },
];

const EventsCard = () => {
  return (
    <motion.div 
      className="bento-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="section-header">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <h3 className="section-title">Upcoming</h3>
        </div>
        <span className="view-details">View All</span>
      </div>

      <div className="space-y-3">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            className="relative p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b ${event.color}`} />
            
            <div className="flex items-start justify-between pl-2">
              <div>
                <p className="text-sm font-semibold text-foreground">{event.title}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {event.date}
                  </span>
                  {event.distance && (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {event.distance}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {event.time}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default EventsCard;
