import { useState, useEffect } from 'react';
import { Check, Flame, Home, ListTodo, BarChart3, Settings, ChevronRight, Plus, Clock, Users } from 'lucide-react';

// Kasana Design System Prototype
// Dark mode first, terracotta + sage palette

const colors = {
  terracotta: {
    400: '#e8926f',
    500: '#dc7046',
    600: '#c9593a',
  },
  sage: {
    300: '#a3baa5',
    400: '#7a9a7d',
    500: '#5a7d5d',
  },
  stone: {
    50: '#fafaf9',
    100: '#f5f5f4',
    400: '#a8a29e',
    500: '#78716c',
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
    950: '#0c0a09',
  },
};

// Progress Ring Component
function ProgressRing({ progress, size = 120, strokeWidth = 8, children }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;
  
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stone[700]}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={progress >= 100 ? colors.sage[400] : colors.terracotta[500]}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

// Task Card Component
function TaskCard({ task, onComplete }) {
  const [completed, setCompleted] = useState(task.completed);
  const [animating, setAnimating] = useState(false);
  
  const handleComplete = () => {
    if (completed) return;
    setAnimating(true);
    setTimeout(() => {
      setCompleted(true);
      setAnimating(false);
      onComplete?.(task);
    }, 300);
  };
  
  const isOverdue = task.due === 'Overdue';
  const isDueToday = task.due === 'Today';
  
  return (
    <div
      className={`
        relative p-4 rounded-xl mb-3 transition-all duration-200
        ${completed ? 'opacity-60' : 'opacity-100'}
        ${isOverdue && !completed ? 'bg-gradient-to-r from-stone-800 to-stone-800/80' : 'bg-stone-800'}
      `}
      style={{
        borderLeft: isOverdue && !completed ? `3px solid ${colors.terracotta[500]}` : 
                   isDueToday && !completed ? `3px solid ${colors.terracotta[400]}` : 
                   '3px solid transparent',
      }}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={handleComplete}
          className={`
            mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center
            transition-all duration-300
            ${completed 
              ? 'border-sage-400 bg-sage-400' 
              : 'border-stone-500 hover:border-terracotta-400'
            }
            ${animating ? 'scale-125' : 'scale-100'}
          `}
          style={{
            borderColor: completed ? colors.sage[400] : colors.stone[500],
            backgroundColor: completed ? colors.sage[400] : 'transparent',
          }}
        >
          {completed && (
            <Check size={14} color={colors.stone[950]} strokeWidth={3} />
          )}
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className={`font-medium ${completed ? 'line-through text-stone-500' : 'text-stone-100'}`}>
              {task.name}
            </span>
            <span className={`text-sm whitespace-nowrap ${
              isOverdue ? 'text-terracotta-400' : 
              isDueToday ? 'text-terracotta-300' : 
              'text-stone-400'
            }`}
            style={{
              color: isOverdue ? colors.terracotta[400] : 
                     isDueToday ? colors.terracotta[400] : 
                     colors.stone[400]
            }}>
              {task.due}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1 text-sm text-stone-400">
            <span>{task.room}</span>
            <span>·</span>
            <span>{task.duration}</span>
          </div>
        </div>
      </div>
      
      {isOverdue && !completed && (
        <div 
          className="absolute top-4 left-0 w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: colors.terracotta[500] }}
        />
      )}
    </div>
  );
}

// Room Card Component
function RoomCard({ room }) {
  const progress = (room.completed / room.total) * 100;
  
  return (
    <div className="bg-stone-800 rounded-xl p-4 flex-1 min-w-[140px]">
      <div className="text-2xl mb-2">{room.icon}</div>
      <div className="font-medium text-stone-100 mb-2">{room.name}</div>
      <div className="h-1.5 bg-stone-700 rounded-full overflow-hidden mb-2">
        <div 
          className="h-full rounded-full transition-all duration-500"
          style={{ 
            width: `${progress}%`,
            backgroundColor: progress >= 100 ? colors.sage[400] : colors.terracotta[500]
          }}
        />
      </div>
      <div className="text-sm text-stone-400">{room.completed}/{room.total} tasks</div>
    </div>
  );
}

// Streak Badge Component
function StreakBadge({ days, showGlow = false }) {
  return (
    <div 
      className={`
        flex items-center gap-2 px-3 py-1.5 rounded-full
        ${showGlow ? 'animate-pulse' : ''}
      `}
      style={{ 
        backgroundColor: colors.stone[800],
        boxShadow: showGlow ? `0 0 20px rgba(245, 158, 11, 0.3)` : 'none'
      }}
    >
      <span className="text-lg" style={{ animation: 'fire-flicker 1s ease-in-out infinite' }}>🔥</span>
      <span className="font-bold text-stone-100" style={{ fontFamily: 'system-ui' }}>{days}</span>
      <span className="text-stone-400 text-sm">days</span>
    </div>
  );
}

// Member Row Component
function MemberRow({ member }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-stone-800 last:border-0">
      <div className="flex items-center gap-3">
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
          style={{ backgroundColor: colors.stone[700] }}
        >
          {member.avatar}
        </div>
        <div>
          <div className="font-medium text-stone-100">
            {member.name}
            {member.isYou && <span className="text-stone-400 text-sm ml-1">(You)</span>}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1">
          <span>🔥</span>
          <span className="text-stone-300">{member.streak}</span>
        </div>
        <div className="text-stone-400">
          {member.todayCompleted}/{member.todayTotal} today
        </div>
      </div>
    </div>
  );
}

// Bottom Navigation
function BottomNav({ active, onChange }) {
  const items = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'tasks', icon: ListTodo, label: 'Tasks' },
    { id: 'stats', icon: BarChart3, label: 'Stats' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];
  
  return (
    <div 
      className="flex items-center justify-around py-3 border-t"
      style={{ 
        backgroundColor: colors.stone[900],
        borderColor: colors.stone[800]
      }}
    >
      {items.map(item => (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          className="flex flex-col items-center gap-1 px-4 py-1"
        >
          <item.icon 
            size={22} 
            color={active === item.id ? colors.terracotta[500] : colors.stone[500]}
          />
          <span 
            className="text-xs"
            style={{ color: active === item.id ? colors.terracotta[500] : colors.stone[500] }}
          >
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
}

// Celebration Modal
function CelebrationModal({ streak, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div 
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(12, 10, 9, 0.9)' }}
        onClick={onClose}
      />
      <div 
        className="relative z-10 p-8 rounded-2xl text-center max-w-sm mx-4"
        style={{ backgroundColor: colors.stone[800] }}
      >
        <div className="text-5xl mb-4">🎉 🔥 🎊</div>
        <div 
          className="text-6xl font-bold mb-2"
          style={{ 
            fontFamily: 'system-ui',
            color: colors.terracotta[400],
            textShadow: `0 0 40px rgba(220, 112, 70, 0.5)`
          }}
        >
          {streak}
        </div>
        <div className="text-2xl font-medium text-stone-100 mb-2">DAYS</div>
        <div className="text-lg text-stone-300 mb-6">You're on fire! 🔥</div>
        <div className="text-sm text-stone-400 mb-6">
          Keep going to unlock the "On Fire" badge
        </div>
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl font-medium text-stone-950"
          style={{ backgroundColor: colors.terracotta[500] }}
        >
          Continue →
        </button>
        <button
          onClick={onClose}
          className="w-full py-3 mt-2 rounded-xl font-medium text-stone-300"
          style={{ backgroundColor: colors.stone[700] }}
        >
          Share achievement
        </button>
      </div>
    </div>
  );
}

// Main App Component
export default function KasanaPrototype() {
  const [activeTab, setActiveTab] = useState('home');
  const [showCelebration, setShowCelebration] = useState(false);
  const [completedCount, setCompletedCount] = useState(4);
  const totalTasks = 6;
  const streak = 14;
  
  const tasks = [
    { id: 1, name: 'Clean kitchen counters', room: '🍳 Kitchen', duration: '10 min', due: 'Today', completed: false },
    { id: 2, name: 'Take out trash', room: '🍳 Kitchen', duration: '5 min', due: 'Today', completed: false },
    { id: 3, name: 'Vacuum living room', room: '🛋️ Living Room', duration: '15 min', due: 'Tomorrow', completed: false },
    { id: 4, name: 'Clean bathroom sink', room: '🛁 Bathroom', duration: '5 min', due: 'Tomorrow', completed: false },
    { id: 5, name: 'Mop kitchen floor', room: '🍳 Kitchen', duration: '15 min', due: 'Overdue', completed: false },
  ];
  
  const rooms = [
    { icon: '🍳', name: 'Kitchen', completed: 3, total: 5 },
    { icon: '🛁', name: 'Bathroom', completed: 4, total: 4 },
    { icon: '🛏️', name: 'Bedroom', completed: 1, total: 4 },
    { icon: '🛋️', name: 'Living', completed: 2, total: 4 },
    { icon: '🧺', name: 'Laundry', completed: 3, total: 4 },
    { icon: '🐾', name: 'Pet', completed: 2, total: 2 },
  ];
  
  const members = [
    { name: 'Francisco', avatar: '👨', streak: 14, todayCompleted: 2, todayTotal: 3, isYou: true },
    { name: 'Sofia', avatar: '👩', streak: 7, todayCompleted: 1, todayTotal: 2, isYou: false },
    { name: 'Maria', avatar: '👧', streak: 3, todayCompleted: 0, todayTotal: 1, isYou: false },
  ];
  
  const handleTaskComplete = (task) => {
    setCompletedCount(prev => Math.min(prev + 1, totalTasks));
    if (Math.random() > 0.7) {
      setTimeout(() => setShowCelebration(true), 500);
    }
  };
  
  const progress = Math.round((completedCount / totalTasks) * 100);
  
  return (
    <div 
      className="min-h-screen flex flex-col"
      style={{ 
        backgroundColor: colors.stone[950],
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        
        @keyframes fire-flicker {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.1) rotate(-3deg); }
          75% { transform: scale(0.95) rotate(3deg); }
        }
      `}</style>
      
      {/* Header */}
      <div 
        className="px-5 py-4 flex items-center justify-between"
        style={{ backgroundColor: colors.stone[950] }}
      >
        <div className="flex items-center gap-3">
          <button className="p-1">
            <div className="w-6 h-0.5 mb-1.5 rounded" style={{ backgroundColor: colors.stone[400] }} />
            <div className="w-6 h-0.5 mb-1.5 rounded" style={{ backgroundColor: colors.stone[400] }} />
            <div className="w-4 h-0.5 rounded" style={{ backgroundColor: colors.stone[400] }} />
          </button>
          <h1 
            className="text-xl font-semibold"
            style={{ 
              color: colors.stone[100],
              fontFamily: "'Outfit', system-ui, sans-serif"
            }}
          >
            My Tasks
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            className="p-2 rounded-lg"
            style={{ backgroundColor: colors.stone[800] }}
          >
            <Home size={20} color={colors.stone[400]} />
          </button>
          <div 
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm"
            style={{ backgroundColor: colors.terracotta[500] }}
          >
            F
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto px-5 pb-24">
        {/* Progress Card */}
        <div 
          className="rounded-2xl p-5 mb-6"
          style={{ backgroundColor: colors.stone[900] }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <ProgressRing progress={progress} size={100} strokeWidth={8}>
                <div className="text-center">
                  <div 
                    className="text-2xl font-bold"
                    style={{ 
                      color: colors.stone[100],
                      fontFamily: "'Outfit', system-ui, sans-serif"
                    }}
                  >
                    {completedCount}/{totalTasks}
                  </div>
                  <div className="text-xs" style={{ color: colors.stone[400] }}>
                    {progress}%
                  </div>
                </div>
              </ProgressRing>
              <div>
                <div className="text-sm mb-1" style={{ color: colors.stone[400] }}>
                  Today's Progress
                </div>
                <div className="text-lg font-medium" style={{ color: colors.stone[100] }}>
                  {progress >= 100 ? 'All done! 🎉' : 
                   progress >= 50 ? 'Keep going!' : 
                   'Let\'s get started'}
                </div>
              </div>
            </div>
            <StreakBadge days={streak} showGlow={streak >= 14} />
          </div>
        </div>
        
        {/* Due Today Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 
              className="text-sm font-medium tracking-wide uppercase"
              style={{ color: colors.stone[400] }}
            >
              Due Today
            </h2>
            <span 
              className="text-xs px-2 py-1 rounded-full"
              style={{ 
                backgroundColor: colors.terracotta[500] + '20',
                color: colors.terracotta[400]
              }}
            >
              2 tasks
            </span>
          </div>
          {tasks.filter(t => t.due === 'Today' || t.due === 'Overdue').map(task => (
            <TaskCard key={task.id} task={task} onComplete={handleTaskComplete} />
          ))}
        </div>
        
        {/* Upcoming Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 
              className="text-sm font-medium tracking-wide uppercase"
              style={{ color: colors.stone[400] }}
            >
              Upcoming
            </h2>
            <button className="flex items-center gap-1 text-sm" style={{ color: colors.terracotta[400] }}>
              View all <ChevronRight size={16} />
            </button>
          </div>
          {tasks.filter(t => t.due === 'Tomorrow').map(task => (
            <TaskCard key={task.id} task={task} onComplete={handleTaskComplete} />
          ))}
        </div>
        
        {/* Rooms Overview */}
        <div className="mb-6">
          <h2 
            className="text-sm font-medium tracking-wide uppercase mb-3"
            style={{ color: colors.stone[400] }}
          >
            Rooms
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">
            {rooms.map(room => (
              <RoomCard key={room.name} room={room} />
            ))}
          </div>
        </div>
        
        {/* Household Members */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 
              className="text-sm font-medium tracking-wide uppercase"
              style={{ color: colors.stone[400] }}
            >
              Household
            </h2>
            <button 
              className="flex items-center gap-1 text-sm"
              style={{ color: colors.sage[400] }}
            >
              <Users size={14} /> Main Apartment
            </button>
          </div>
          <div 
            className="rounded-xl p-4"
            style={{ backgroundColor: colors.stone[800] }}
          >
            {members.map(member => (
              <MemberRow key={member.name} member={member} />
            ))}
          </div>
        </div>
      </div>
      
      {/* FAB */}
      <button
        className="fixed bottom-24 right-5 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{ 
          backgroundColor: colors.terracotta[500],
          boxShadow: `0 4px 20px rgba(220, 112, 70, 0.4)`
        }}
      >
        <Plus size={24} color={colors.stone[950]} />
      </button>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0">
        <BottomNav active={activeTab} onChange={setActiveTab} />
      </div>
      
      {/* Celebration Modal */}
      {showCelebration && (
        <CelebrationModal streak={streak} onClose={() => setShowCelebration(false)} />
      )}
    </div>
  );
}
