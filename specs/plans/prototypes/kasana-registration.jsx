import { useState, useEffect } from 'react';
import { Check, ChevronRight, ChevronLeft, Mail, Lock, User, Eye, EyeOff, Home, Users, Dog, Cat, Sparkles, Loader2, Plus, X, ArrowRight } from 'lucide-react';

// Kasana Design System Colors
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
    200: '#e7e5e4',
    400: '#a8a29e',
    500: '#78716c',
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
    950: '#0c0a09',
  },
};

// Reusable Components
function Button({ children, variant = 'primary', disabled, loading, onClick, className = '' }) {
  const baseStyles = "w-full py-3.5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary: `text-stone-950 ${disabled ? 'opacity-50' : 'hover:brightness-110'}`,
    secondary: `text-stone-100 ${disabled ? 'opacity-50' : 'hover:brightness-110'}`,
    outline: `border-2 text-stone-100 ${disabled ? 'opacity-50' : 'hover:bg-stone-800'}`,
    ghost: `text-stone-300 ${disabled ? 'opacity-50' : 'hover:bg-stone-800'}`,
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={{
        backgroundColor: variant === 'primary' ? colors.terracotta[500] :
                        variant === 'secondary' ? colors.stone[700] :
                        variant === 'outline' ? 'transparent' : 'transparent',
        borderColor: variant === 'outline' ? colors.stone[600] : 'transparent',
      }}
    >
      {loading ? <Loader2 size={20} className="animate-spin" /> : children}
    </button>
  );
}

function Input({ icon: Icon, type = 'text', placeholder, value, onChange, error }) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2">
        <Icon size={20} color={colors.stone[500]} />
      </div>
      <input
        type={isPassword && showPassword ? 'text' : type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full py-3.5 pl-12 pr-12 rounded-xl text-stone-100 placeholder-stone-500 outline-none transition-all duration-200"
        style={{
          backgroundColor: colors.stone[800],
          border: `2px solid ${error ? colors.terracotta[500] : 'transparent'}`,
        }}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2"
        >
          {showPassword ? 
            <EyeOff size={20} color={colors.stone[500]} /> : 
            <Eye size={20} color={colors.stone[500]} />
          }
        </button>
      )}
      {error && (
        <p className="text-sm mt-1.5 ml-1" style={{ color: colors.terracotta[400] }}>{error}</p>
      )}
    </div>
  );
}

function ProgressBar({ current, total }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="h-1 flex-1 rounded-full transition-all duration-300"
          style={{
            backgroundColor: i < current ? colors.terracotta[500] : colors.stone[700],
          }}
        />
      ))}
    </div>
  );
}

function OptionCard({ icon, emoji, title, description, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full p-4 rounded-xl text-left transition-all duration-200 flex items-center gap-4"
      style={{
        backgroundColor: selected ? colors.terracotta[500] + '15' : colors.stone[800],
        border: `2px solid ${selected ? colors.terracotta[500] : 'transparent'}`,
      }}
    >
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
        style={{ backgroundColor: selected ? colors.terracotta[500] + '30' : colors.stone[700] }}
      >
        {emoji || icon}
      </div>
      <div className="flex-1">
        <div className="font-medium text-stone-100">{title}</div>
        {description && <div className="text-sm text-stone-400 mt-0.5">{description}</div>}
      </div>
      {selected && (
        <div 
          className="w-6 h-6 rounded-full flex items-center justify-center"
          style={{ backgroundColor: colors.terracotta[500] }}
        >
          <Check size={14} color={colors.stone[950]} strokeWidth={3} />
        </div>
      )}
    </button>
  );
}

function CounterInput({ label, value, onChange, min = 0, max = 10 }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-stone-100">{label}</span>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-medium disabled:opacity-30"
          style={{ backgroundColor: colors.stone[700] }}
        >
          −
        </button>
        <span 
          className="w-8 text-center text-xl font-semibold"
          style={{ color: colors.stone[100], fontFamily: "'Outfit', system-ui" }}
        >
          {value}
        </span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-medium disabled:opacity-30"
          style={{ backgroundColor: colors.stone[700] }}
        >
          +
        </button>
      </div>
    </div>
  );
}

function MemberInput({ members, onChange }) {
  const addMember = () => {
    onChange([...members, { name: '', id: Date.now() }]);
  };
  
  const updateMember = (id, name) => {
    onChange(members.map(m => m.id === id ? { ...m, name } : m));
  };
  
  const removeMember = (id) => {
    onChange(members.filter(m => m.id !== id));
  };
  
  return (
    <div className="space-y-3">
      {members.map((member, index) => (
        <div key={member.id} className="flex items-center gap-2">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
            style={{ backgroundColor: colors.sage[400] + '30', color: colors.sage[400] }}
          >
            {index + 1}
          </div>
          <input
            type="text"
            placeholder={index === 0 ? "Your name" : `Member ${index + 1} name`}
            value={member.name}
            onChange={(e) => updateMember(member.id, e.target.value)}
            className="flex-1 py-3 px-4 rounded-xl text-stone-100 placeholder-stone-500 outline-none"
            style={{ backgroundColor: colors.stone[800] }}
          />
          {index > 0 && (
            <button
              onClick={() => removeMember(member.id)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: colors.stone[800] }}
            >
              <X size={18} color={colors.stone[400]} />
            </button>
          )}
        </div>
      ))}
      {members.length < 6 && (
        <button
          onClick={addMember}
          className="w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm"
          style={{ 
            backgroundColor: colors.stone[800],
            color: colors.terracotta[400],
            border: `1px dashed ${colors.stone[600]}`
          }}
        >
          <Plus size={18} /> Add household member
        </button>
      )}
    </div>
  );
}

// Welcome Screen
function WelcomeScreen({ onGetStarted, onLogin }) {
  return (
    <div className="min-h-screen flex flex-col p-6" style={{ backgroundColor: colors.stone[950] }}>
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        {/* Logo */}
        <div 
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
          style={{ 
            background: `linear-gradient(135deg, ${colors.terracotta[500]}, ${colors.terracotta[600]})`,
            boxShadow: `0 8px 32px ${colors.terracotta[500]}40`
          }}
        >
          <span className="text-4xl">🏠</span>
        </div>
        
        {/* Brand */}
        <h1 
          className="text-4xl font-bold mb-3"
          style={{ 
            color: colors.stone[100],
            fontFamily: "'Outfit', system-ui"
          }}
        >
          Kasana
        </h1>
        <p className="text-lg mb-2" style={{ color: colors.stone[300] }}>
          Your home, effortlessly managed
        </p>
        <p className="text-sm max-w-xs" style={{ color: colors.stone[500] }}>
          AI-powered cleaning schedules that adapt to your life. Set up in 2 minutes.
        </p>
        
        {/* Features */}
        <div className="flex gap-6 mt-8 mb-12">
          {[
            { emoji: '✨', label: 'AI Setup' },
            { emoji: '🔥', label: 'Streaks' },
            { emoji: '👨‍👩‍👧', label: 'Family' },
          ].map(feature => (
            <div key={feature.label} className="text-center">
              <div className="text-2xl mb-1">{feature.emoji}</div>
              <div className="text-xs" style={{ color: colors.stone[400] }}>{feature.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Actions */}
      <div className="space-y-3">
        <Button onClick={onGetStarted}>
          Get Started <ArrowRight size={18} />
        </Button>
        <Button variant="ghost" onClick={onLogin}>
          Already have an account? Log in
        </Button>
      </div>
    </div>
  );
}

// Registration Screen
function RegistrationScreen({ onSubmit, onBack, onSocialAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Invalid email format';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 8) newErrors.password = 'At least 8 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = () => {
    if (validate()) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        onSubmit({ email, password, name });
      }, 1500);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col p-6" style={{ backgroundColor: colors.stone[950] }}>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 -ml-2">
          <ChevronLeft size={24} color={colors.stone[400]} />
        </button>
        <div>
          <h1 
            className="text-2xl font-bold"
            style={{ color: colors.stone[100], fontFamily: "'Outfit', system-ui" }}
          >
            Create account
          </h1>
          <p className="text-sm" style={{ color: colors.stone[400] }}>
            Start your journey to a cleaner home
          </p>
        </div>
      </div>
      
      {/* Social Auth */}
      <div className="space-y-3 mb-6">
        <button
          onClick={() => onSocialAuth('google')}
          className="w-full py-3.5 rounded-xl flex items-center justify-center gap-3 font-medium"
          style={{ backgroundColor: colors.stone[800], color: colors.stone[100] }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>
        <button
          onClick={() => onSocialAuth('apple')}
          className="w-full py-3.5 rounded-xl flex items-center justify-center gap-3 font-medium"
          style={{ backgroundColor: colors.stone[800], color: colors.stone[100] }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
          Continue with Apple
        </button>
      </div>
      
      {/* Divider */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px" style={{ backgroundColor: colors.stone[700] }} />
        <span className="text-sm" style={{ color: colors.stone[500] }}>or</span>
        <div className="flex-1 h-px" style={{ backgroundColor: colors.stone[700] }} />
      </div>
      
      {/* Form */}
      <div className="space-y-4 mb-8">
        <Input
          icon={User}
          placeholder="Your name"
          value={name}
          onChange={setName}
          error={errors.name}
        />
        <Input
          icon={Mail}
          type="email"
          placeholder="Email address"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <Input
          icon={Lock}
          type="password"
          placeholder="Password (8+ characters)"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
      </div>
      
      {/* Submit */}
      <div className="mt-auto space-y-4">
        <Button onClick={handleSubmit} loading={loading}>
          Create account
        </Button>
        <p className="text-xs text-center" style={{ color: colors.stone[500] }}>
          By creating an account, you agree to our{' '}
          <span style={{ color: colors.terracotta[400] }}>Terms</span> and{' '}
          <span style={{ color: colors.terracotta[400] }}>Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}

// Onboarding Step Component
function OnboardingStep({ step, totalSteps, title, subtitle, children, onNext, onBack, canProgress = true, loading = false }) {
  return (
    <div className="min-h-screen flex flex-col p-6" style={{ backgroundColor: colors.stone[950] }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <button onClick={onBack} className="p-2 -ml-2">
          <ChevronLeft size={24} color={colors.stone[400]} />
        </button>
        <span className="text-sm" style={{ color: colors.stone[500] }}>
          Step {step} of {totalSteps}
        </span>
        <div className="w-10" />
      </div>
      
      {/* Progress */}
      <div className="mb-8">
        <ProgressBar current={step} total={totalSteps} />
      </div>
      
      {/* Content */}
      <div className="mb-6">
        <h1 
          className="text-2xl font-bold mb-2"
          style={{ color: colors.stone[100], fontFamily: "'Outfit', system-ui" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm" style={{ color: colors.stone[400] }}>
            {subtitle}
          </p>
        )}
      </div>
      
      {/* Step Content */}
      <div className="flex-1">
        {children}
      </div>
      
      {/* Action */}
      <div className="mt-6">
        <Button onClick={onNext} disabled={!canProgress} loading={loading}>
          {step === totalSteps ? 'Generate My Plan' : 'Continue'}
          {step !== totalSteps && <ChevronRight size={18} />}
          {step === totalSteps && <Sparkles size={18} />}
        </Button>
      </div>
    </div>
  );
}

// AI Generating Screen
function GeneratingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  
  const stages = [
    { text: 'Analyzing your home...', emoji: '🏠' },
    { text: 'Creating task templates...', emoji: '📋' },
    { text: 'Optimizing schedule...', emoji: '📅' },
    { text: 'Assigning to members...', emoji: '👨‍👩‍👧' },
    { text: 'Finalizing your plan...', emoji: '✨' },
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return p + 2;
      });
    }, 80);
    
    return () => clearInterval(interval);
  }, [onComplete]);
  
  useEffect(() => {
    setStage(Math.min(Math.floor(progress / 20), stages.length - 1));
  }, [progress]);
  
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
      style={{ backgroundColor: colors.stone[950] }}
    >
      {/* Animated Icon */}
      <div 
        className="w-24 h-24 rounded-3xl flex items-center justify-center mb-8 animate-pulse"
        style={{ 
          background: `linear-gradient(135deg, ${colors.terracotta[500]}, ${colors.sage[400]})`,
          boxShadow: `0 12px 40px ${colors.terracotta[500]}30`
        }}
      >
        <Sparkles size={40} color={colors.stone[950]} />
      </div>
      
      {/* Title */}
      <h1 
        className="text-2xl font-bold mb-2"
        style={{ color: colors.stone[100], fontFamily: "'Outfit', system-ui" }}
      >
        Creating your plan
      </h1>
      
      {/* Stage Text */}
      <p className="text-lg mb-8" style={{ color: colors.stone[300] }}>
        {stages[stage].emoji} {stages[stage].text}
      </p>
      
      {/* Progress Bar */}
      <div className="w-full max-w-xs mb-4">
        <div 
          className="h-2 rounded-full overflow-hidden"
          style={{ backgroundColor: colors.stone[800] }}
        >
          <div 
            className="h-full rounded-full transition-all duration-200"
            style={{ 
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${colors.terracotta[500]}, ${colors.sage[400]})`
            }}
          />
        </div>
      </div>
      
      {/* Progress Text */}
      <p className="text-sm" style={{ color: colors.stone[500] }}>
        {progress}% complete
      </p>
    </div>
  );
}

// Plan Preview Screen
function PlanPreviewScreen({ plan, onConfirm, onEdit }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: colors.stone[950] }}>
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-center mb-4">
          <div 
            className="px-4 py-2 rounded-full flex items-center gap-2"
            style={{ backgroundColor: colors.sage[400] + '20' }}
          >
            <Check size={16} color={colors.sage[400]} />
            <span className="text-sm font-medium" style={{ color: colors.sage[400] }}>
              Plan Ready!
            </span>
          </div>
        </div>
        <h1 
          className="text-2xl font-bold text-center mb-2"
          style={{ color: colors.stone[100], fontFamily: "'Outfit', system-ui" }}
        >
          Your cleaning plan
        </h1>
        <p className="text-sm text-center" style={{ color: colors.stone[400] }}>
          Review and customize before getting started
        </p>
      </div>
      
      {/* Plan Summary */}
      <div className="px-6 mb-4">
        <div 
          className="p-4 rounded-xl flex items-center justify-around"
          style={{ backgroundColor: colors.stone[900] }}
        >
          <div className="text-center">
            <div 
              className="text-2xl font-bold"
              style={{ color: colors.terracotta[400], fontFamily: "'Outfit', system-ui" }}
            >
              {plan.totalTasks}
            </div>
            <div className="text-xs" style={{ color: colors.stone[400] }}>Tasks</div>
          </div>
          <div className="w-px h-10" style={{ backgroundColor: colors.stone[700] }} />
          <div className="text-center">
            <div 
              className="text-2xl font-bold"
              style={{ color: colors.sage[400], fontFamily: "'Outfit', system-ui" }}
            >
              {plan.rooms.length}
            </div>
            <div className="text-xs" style={{ color: colors.stone[400] }}>Rooms</div>
          </div>
          <div className="w-px h-10" style={{ backgroundColor: colors.stone[700] }} />
          <div className="text-center">
            <div 
              className="text-2xl font-bold"
              style={{ color: colors.stone[100], fontFamily: "'Outfit', system-ui" }}
            >
              {plan.weeklyMinutes}
            </div>
            <div className="text-xs" style={{ color: colors.stone[400] }}>Min/week</div>
          </div>
        </div>
      </div>
      
      {/* Rooms List */}
      <div className="flex-1 overflow-auto px-6 pb-32">
        {plan.rooms.map((room, index) => (
          <div key={room.name} className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{room.icon}</span>
                <span className="font-medium" style={{ color: colors.stone[100] }}>
                  {room.name}
                </span>
              </div>
              <span className="text-sm" style={{ color: colors.stone[500] }}>
                {room.tasks.length} tasks
              </span>
            </div>
            <div 
              className="rounded-xl overflow-hidden"
              style={{ backgroundColor: colors.stone[800] }}
            >
              {room.tasks.map((task, taskIndex) => (
                <div 
                  key={task.name}
                  className="p-3 flex items-center justify-between"
                  style={{ 
                    borderBottom: taskIndex < room.tasks.length - 1 ? 
                      `1px solid ${colors.stone[700]}` : 'none'
                  }}
                >
                  <div>
                    <div className="text-sm" style={{ color: colors.stone[200] }}>
                      {task.name}
                    </div>
                    <div className="text-xs" style={{ color: colors.stone[500] }}>
                      {task.frequency} · {task.duration} min · {task.assignee}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* Fixed Actions */}
      <div 
        className="fixed bottom-0 left-0 right-0 p-6 pt-4"
        style={{ 
          backgroundColor: colors.stone[950],
          borderTop: `1px solid ${colors.stone[800]}`
        }}
      >
        <Button onClick={onConfirm}>
          Looks good! Let's start 🎉
        </Button>
        <button
          onClick={onEdit}
          className="w-full py-3 mt-2 text-sm"
          style={{ color: colors.stone[400] }}
        >
          Edit plan manually
        </button>
      </div>
    </div>
  );
}

// Main App Component
export default function KasanaRegistration() {
  const [screen, setScreen] = useState('welcome');
  const [userData, setUserData] = useState({ name: '' });
  
  // Onboarding state
  const [homeType, setHomeType] = useState(null);
  const [rooms, setRooms] = useState({ bedrooms: 2, bathrooms: 1 });
  const [householdType, setHouseholdType] = useState(null);
  const [pets, setPets] = useState({ dogs: 0, cats: 0, birds: 0, other: 0 });
  const [cleaningStyle, setCleaningStyle] = useState(null);
  const [members, setMembers] = useState([{ name: '', id: 1 }]);
  
  const totalPets = pets.dogs + pets.cats + pets.birds + pets.other;
  
  // Mock generated plan
  const petTasks = [];
  if (pets.dogs > 0) {
    petTasks.push(
      { name: 'Vacuum pet hair', frequency: pets.dogs > 2 ? 'Daily' : 'Every 2 days', duration: 15, assignee: members[0]?.name || 'You' },
      { name: 'Wash dog bed(s)', frequency: 'Weekly', duration: 20, assignee: members[1]?.name || members[0]?.name || 'You' },
      { name: 'Clean food & water bowls', frequency: 'Daily', duration: 5, assignee: members[0]?.name || 'You' },
    );
  }
  if (pets.cats > 0) {
    petTasks.push(
      { name: 'Clean litter box', frequency: 'Daily', duration: 5, assignee: members[0]?.name || 'You' },
      { name: 'Deep clean litter area', frequency: 'Weekly', duration: 15, assignee: members[1]?.name || members[0]?.name || 'You' },
    );
  }
  if (pets.birds > 0) {
    petTasks.push(
      { name: 'Clean bird cage', frequency: 'Every 2 days', duration: 10, assignee: members[0]?.name || 'You' },
    );
  }
  
  const baseRooms = [
    {
      name: 'Kitchen',
      icon: '🍳',
      tasks: [
        { name: 'Clean countertops', frequency: 'Daily', duration: 10, assignee: members[0]?.name || 'You' },
        { name: 'Wash dishes', frequency: 'Daily', duration: 15, assignee: members[0]?.name || 'You' },
        { name: 'Mop floor', frequency: 'Weekly', duration: 15, assignee: members[1]?.name || members[0]?.name || 'You' },
        { name: 'Clean oven', frequency: 'Monthly', duration: 30, assignee: members[0]?.name || 'You' },
      ]
    },
    {
      name: 'Bathroom',
      icon: '🛁',
      tasks: [
        { name: 'Clean toilet', frequency: 'Weekly', duration: 10, assignee: members[1]?.name || members[0]?.name || 'You' },
        { name: 'Clean shower', frequency: 'Weekly', duration: 15, assignee: members[0]?.name || 'You' },
        { name: 'Replace towels', frequency: 'Weekly', duration: 5, assignee: members[0]?.name || 'You' },
      ]
    },
    {
      name: 'Bedroom',
      icon: '🛏️',
      tasks: [
        { name: 'Make bed', frequency: 'Daily', duration: 3, assignee: members[0]?.name || 'You' },
        { name: 'Change sheets', frequency: 'Weekly', duration: 10, assignee: members[0]?.name || 'You' },
        { name: 'Vacuum', frequency: 'Weekly', duration: 15, assignee: members[1]?.name || members[0]?.name || 'You' },
      ]
    },
    {
      name: 'Living Room',
      icon: '🛋️',
      tasks: [
        { name: 'Tidy up', frequency: 'Daily', duration: 10, assignee: members[0]?.name || 'You' },
        { name: 'Vacuum', frequency: 'Weekly', duration: 20, assignee: members[0]?.name || 'You' },
        { name: 'Dust surfaces', frequency: 'Weekly', duration: 15, assignee: members[1]?.name || members[0]?.name || 'You' },
      ]
    },
  ];
  
  const allRooms = totalPets > 0 
    ? [...baseRooms, { name: 'Pet Care', icon: '🐾', tasks: petTasks }]
    : baseRooms;
  
  const generatedPlan = {
    totalTasks: allRooms.reduce((sum, room) => sum + room.tasks.length, 0),
    weeklyMinutes: 180 + (totalPets * 20),
    rooms: allRooms
  };
  
  // Render current screen
  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return (
          <WelcomeScreen 
            onGetStarted={() => setScreen('register')}
            onLogin={() => setScreen('login')}
          />
        );
        
      case 'register':
        return (
          <RegistrationScreen
            onSubmit={(data) => {
              setUserData(data);
              setMembers([{ name: data.name, id: 1 }]);
              setScreen('onboarding-1');
            }}
            onBack={() => setScreen('welcome')}
            onSocialAuth={(provider) => {
              setUserData({ name: 'Francisco' });
              setMembers([{ name: 'Francisco', id: 1 }]);
              setScreen('onboarding-1');
            }}
          />
        );
        
      case 'onboarding-1':
        return (
          <OnboardingStep
            step={1}
            totalSteps={5}
            title="What type of home is this?"
            subtitle="We'll customize tasks based on your space"
            onNext={() => setScreen('onboarding-2')}
            onBack={() => setScreen('register')}
            canProgress={!!homeType}
          >
            <div className="space-y-3">
              <OptionCard
                emoji="🏢"
                title="Apartment"
                description="Condo, flat, or apartment unit"
                selected={homeType === 'apartment'}
                onClick={() => setHomeType('apartment')}
              />
              <OptionCard
                emoji="🏠"
                title="House"
                description="Detached or semi-detached home"
                selected={homeType === 'house'}
                onClick={() => setHomeType('house')}
              />
              <OptionCard
                emoji="🏡"
                title="Studio"
                description="Open-plan single room"
                selected={homeType === 'studio'}
                onClick={() => setHomeType('studio')}
              />
              <OptionCard
                emoji="🏘️"
                title="Townhouse"
                description="Multi-floor attached home"
                selected={homeType === 'townhouse'}
                onClick={() => setHomeType('townhouse')}
              />
            </div>
          </OnboardingStep>
        );
        
      case 'onboarding-2':
        return (
          <OnboardingStep
            step={2}
            totalSteps={5}
            title="How many rooms?"
            subtitle="This helps us create the right task list"
            onNext={() => setScreen('onboarding-3')}
            onBack={() => setScreen('onboarding-1')}
            canProgress={true}
          >
            <div 
              className="rounded-xl p-4 divide-y"
              style={{ 
                backgroundColor: colors.stone[800],
                divideColor: colors.stone[700]
              }}
            >
              <CounterInput 
                label="🛏️ Bedrooms" 
                value={rooms.bedrooms} 
                onChange={(v) => setRooms({ ...rooms, bedrooms: v })}
                max={6}
              />
              <CounterInput 
                label="🛁 Bathrooms" 
                value={rooms.bathrooms} 
                onChange={(v) => setRooms({ ...rooms, bathrooms: v })}
                max={4}
              />
            </div>
            <p className="text-sm mt-4" style={{ color: colors.stone[500] }}>
              We'll automatically add kitchen, living room, and laundry areas.
            </p>
          </OnboardingStep>
        );
        
      case 'onboarding-3':
        return (
          <OnboardingStep
            step={3}
            totalSteps={5}
            title="Who lives here?"
            subtitle="We'll tailor the cleaning load accordingly"
            onNext={() => setScreen('onboarding-4')}
            onBack={() => setScreen('onboarding-2')}
            canProgress={!!householdType}
          >
            <div className="space-y-3">
              <OptionCard
                emoji="🧑"
                title="Solo"
                description="Just me"
                selected={householdType === 'solo'}
                onClick={() => setHouseholdType('solo')}
              />
              <OptionCard
                emoji="💑"
                title="Couple"
                description="Two adults"
                selected={householdType === 'couple'}
                onClick={() => setHouseholdType('couple')}
              />
              <OptionCard
                emoji="👨‍👩‍👧‍👦"
                title="Family"
                description="Parents and children"
                selected={householdType === 'family'}
                onClick={() => setHouseholdType('family')}
              />
              <OptionCard
                emoji="👥"
                title="Roommates"
                description="Friends or housemates"
                selected={householdType === 'roommates'}
                onClick={() => setHouseholdType('roommates')}
              />
              <OptionCard
                emoji="🏖️"
                title="Vacation Home"
                description="Second home or holiday property"
                selected={householdType === 'vacation'}
                onClick={() => setHouseholdType('vacation')}
              />
              <OptionCard
                emoji="🔑"
                title="Short-Term Rental"
                description="Airbnb, VRBO, or guest property"
                selected={householdType === 'short_term_rental'}
                onClick={() => setHouseholdType('short_term_rental')}
              />
            </div>
          </OnboardingStep>
        );
        
      case 'onboarding-4':
        return (
          <OnboardingStep
            step={4}
            totalSteps={5}
            title="Any furry friends?"
            subtitle="We'll add pet-related cleaning tasks"
            onNext={() => setScreen('onboarding-5')}
            onBack={() => setScreen('onboarding-3')}
            canProgress={true}
          >
            <div 
              className="rounded-xl p-4 divide-y"
              style={{ 
                backgroundColor: colors.stone[800],
                divideColor: colors.stone[700]
              }}
            >
              <CounterInput 
                label="🐕 Dogs" 
                value={pets.dogs} 
                onChange={(v) => setPets({ ...pets, dogs: v })}
                max={5}
              />
              <CounterInput 
                label="🐈 Cats" 
                value={pets.cats} 
                onChange={(v) => setPets({ ...pets, cats: v })}
                max={5}
              />
              <CounterInput 
                label="🐦 Birds" 
                value={pets.birds} 
                onChange={(v) => setPets({ ...pets, birds: v })}
                max={5}
              />
              <CounterInput 
                label="🐾 Other pets" 
                value={pets.other} 
                onChange={(v) => setPets({ ...pets, other: v })}
                max={5}
              />
            </div>
            {totalPets > 0 && (
              <div 
                className="mt-4 p-3 rounded-xl flex items-center gap-3"
                style={{ backgroundColor: colors.sage[400] + '15' }}
              >
                <span className="text-xl">✨</span>
                <p className="text-sm" style={{ color: colors.sage[300] }}>
                  We'll add {totalPets > 2 ? 'extra' : ''} pet cleaning tasks like vacuuming fur, 
                  {pets.cats > 0 ? ' litter box maintenance,' : ''} 
                  {pets.dogs > 0 ? ' washing pet beds,' : ''} and more.
                </p>
              </div>
            )}
            {totalPets === 0 && (
              <p className="text-sm mt-4" style={{ color: colors.stone[500] }}>
                No pets? No problem! Leave everything at 0 to skip pet tasks.
              </p>
            )}
          </OnboardingStep>
        );
        
      case 'onboarding-5':
        return (
          <OnboardingStep
            step={5}
            totalSteps={5}
            title="Add household members"
            subtitle="We'll assign tasks fairly across everyone"
            onNext={() => setScreen('generating')}
            onBack={() => setScreen('onboarding-4')}
            canProgress={members.some(m => m.name.trim())}
          >
            <MemberInput members={members} onChange={setMembers} />
            <p className="text-sm mt-4" style={{ color: colors.stone[500] }}>
              You can always invite more members later via email.
            </p>
          </OnboardingStep>
        );
        
      case 'generating':
        return <GeneratingScreen onComplete={() => setScreen('preview')} />;
        
      case 'preview':
        return (
          <PlanPreviewScreen 
            plan={generatedPlan}
            onConfirm={() => setScreen('complete')}
            onEdit={() => {}}
          />
        );
        
      case 'complete':
        return (
          <div 
            className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
            style={{ backgroundColor: colors.stone[950] }}
          >
            <div className="text-6xl mb-6">🎉</div>
            <h1 
              className="text-3xl font-bold mb-3"
              style={{ color: colors.stone[100], fontFamily: "'Outfit', system-ui" }}
            >
              You're all set!
            </h1>
            <p className="text-lg mb-2" style={{ color: colors.stone[300] }}>
              Welcome to Kasana, {members[0]?.name || 'friend'}!
            </p>
            <p className="text-sm mb-8 max-w-xs" style={{ color: colors.stone[500] }}>
              Your personalized cleaning plan is ready. Let's keep your home sparkling!
            </p>
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ backgroundColor: colors.sage[400] + '20' }}
            >
              <span>🔥</span>
              <span className="font-medium" style={{ color: colors.sage[400] }}>
                Day 1 of your streak starts now!
              </span>
            </div>
            <Button onClick={() => setScreen('welcome')}>
              Go to Dashboard →
            </Button>
          </div>
        );
        
      default:
        return <WelcomeScreen onGetStarted={() => setScreen('register')} />;
    }
  };
  
  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
      `}</style>
      {renderScreen()}
    </div>
  );
}
