import { useState, useEffect, useInsertionEffect } from 'react'
import './App.css'
import ProfileImg from "./assets/Profile.jpg"
import HeroImg from "./assets/Hero.jpg"
import {
  LayoutDashboard,
  Dumbbell,
  CheckSquare,
  LineChart,
  Settings,
  Zap,
  Menu,
  X,
  Activity,
  Flame,
  Droplets,
  Trophy,
  Calendar,
  CheckCircle2,
  Circle,
} from 'lucide-react'

function App() {
  const AnimatedNumber = ({value,suffix = ""}) =>{
    const [count,setCount] = useState(0);


      useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    const duration = 1000;
    const increment = end / (duration / 16);

    const timer  = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      }else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count.toLocaleString("en-EN")}{suffix}</span>;
  };

  const AnimatedProgressBar = ({percentage, colorClass}) =>{
    const [width,setWidth] = useState("0%")

    useInsertionEffect(() =>{
      const timer = setTimeout(() => setWidth(percentage),100);
      return () => clearTimeout(timer);
    }, [percentage]);

    return (
      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
        <div 
          style={{width}}
          className={`h-full transition-all duration-1000 ease-out ${colorClass}`}
        />
      </div>
    );
  };

  const AnimatedProgressBarH = ({percentage, colorClass}) =>{
  const [height,setHeight] = useState("0%")

  useInsertionEffect(() =>{
    const timer = setTimeout(() => setHeight(percentage),100);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="w-full h-full bg-slate-800/50 rounded-lg overflow-hidden flex items-end">
      <div 
        style={{ height }}
        className={`w-full transition-all duration-1000 ease-out ${colorClass}`}
      />
    </div>
  );
  };

  const [activeTab, setActiveTab] = useState(() => {
  return localStorage.getItem('apex_active_tab') || 'Home'
})
  const [isAnimating, setIsAnimating] = useState(false)
  const [count, setCount] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dashboardKey, setDashboardKey] = useState(0)
  const [animateBars, setAnimateBars] = useState(false)


  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Dumbbell, label: 'Workouts' },
    { icon: CheckSquare, label: 'Habit Tracker' },
    { icon: LineChart, label: 'Analytics' },
    { icon: Settings, label: 'Settings' },
  ]

const handleTabChange = (label) => {
  setAnimateBars(false); 
  setIsAnimating(true); 

  setTimeout(() => {
    setActiveTab(label); 
    localStorage.setItem('apex_active_tab', label);
    setDashboardKey(prev => prev + 1);
  }, 300);

  setTimeout(() => {
    setIsAnimating(false); 
    setTimeout(() => {
      setAnimateBars(true);
    }, 100);
  }, 600);
};

  useEffect(() => {
    if (activeTab === 'Dashboard') {
      setAnimateBars(true);
    }
  }, [activeTab]);



  return (
    <div className="bg-slate-950 min-h-screen text-white overflow-x-hidden relative">

      {isAnimating && (
        <div className="fixed inset-0 z-[100] bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 animate-curtain pointer-events-none flex items-center justify-center">
          <Zap size={64} className="text-slate-950 animate-bounce" />
        </div>
      )}

      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 right-4 z-[60] p-2 rounded-full bg-slate-900/80 border border-slate-800 text-slate-200 backdrop-blur-md overflow-hidden transition-all duration-500 transform opacity-100 scale-100 translate-y-0 pointer-events-auto md:opacity-0 md:scale-50 md:-translate-y-3 md:pointer-events-none"
      >
        <div className="relative w-[22px] h-[22px]">
          <Menu
            size={22}
            className={`absolute inset-0 transition-all duration-300 ease-in-out ${
              mobileOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
            }`}
          />
          <X
            size={22}
            className={`absolute inset-0 transition-all duration-300 ease-in-out ${
              mobileOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
            }`}
          />
        </div>
      </button>

      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-500 md:opacity-0 md:pointer-events-none ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <header
        className={`fixed left-0 top-0 h-full bg-slate-950 border-r border-slate-800/80 transition-all duration-500 ease-in-out z-50 group overflow-hidden ${
        isAnimating ? '-translate-x-full' : 'translate-x-0'
        } ${
          mobileOpen ? 'w-64' : 'w-16'
        } md:w-16 md:hover:w-64`}
      >
        <nav className="flex flex-col gap-4 p-4 mt-10">
          <div className="absolute bottom-6 left-0 w-full px-4 flex items-center">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="col-start-1 row-start-1 w-8 h-8 group-hover:scale-150 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center font-bold text-sm border border-orange-500/30 transition-all duration-500">
                <img onClick={() => { handleTabChange("Settings")}} src={ProfileImg} alt="Profile" className="w-full h-full bg-cover rounded-full" />
              </div>
              <span
                className={`col-start-1 row-start-1 transition-all duration-500 whitespace-nowrap font-medium text-sm text-slate-300 ml-10 ${
                  mobileOpen ? 'opacity-100' : 'opacity-0'
                } md:opacity-0 md:group-hover:opacity-100`}
              >
                Kesha
              </span>
            </div>
          </div>

          <div
            onClick={() => { handleTabChange("Home"); setMobileOpen(false); }}
            className="relative flex items-center rounded-lg mb-5 cursor-pointer">
            <div className="grid place-items-start">
              <Zap
                size={40}
                className={`col-start-1 row-start-1 text-orange-500 fill-orange-500/20 transition-all duration-500 transform ${
                  mobileOpen ? 'opacity-0 scale-75' : 'opacity-100'
                } md:opacity-100 md:group-hover:opacity-0 md:group-hover:scale-75`}
              />
              <h1
                className={`col-start-1 row-start-1 transition-all duration-500 whitespace-nowrap font-black text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 ${
                  mobileOpen ? 'opacity-100' : 'opacity-0'
                } md:opacity-0 md:group-hover:opacity-100`}
              >
                APEX CORE
              </h1>
            </div>
          </div>

          <ul className="flex flex-col gap-4">
            {navItems.map(({ icon: Icon, label }) => (
              <li
                key={label}
                onClick={() => { handleTabChange(label); setMobileOpen(false); }}
                className={`relative flex items-center cursor-pointer p-2 rounded-lg transition-colors ${
                  activeTab === label ? 'text-orange-500 font-bold' : 'text-slate-400 hover:text-orange-500'
                }`}
              >
                <div className="grid place-items-start">
                  <Icon
                    size={24}
                    className={`col-start-1 row-start-1 transition-all duration-500 transform ${
                      mobileOpen ? 'opacity-0 scale-75' : 'opacity-100'
                    } md:opacity-100 md:group-hover:opacity-0 md:group-hover:scale-75`}
                  />
                  <span
                    className={`col-start-1 row-start-1 transition-all duration-500 whitespace-nowrap font-medium transform ${
                      mobileOpen ? 'opacity-100 translate-x-2' : 'opacity-0'
                    } md:opacity-0 md:group-hover:opacity-100 md:group-hover:translate-x-2`}
                  >
                    {label}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className={`${isAnimating ? 'ml-0' : 'ml-16'} min-h-screen bg-slate-950 text-white relative transition-all duration-500`}>
        {activeTab === 'Home' && (
        <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center z-0 opacity-40 scale-105"
            style={{ backgroundImage: `url(${HeroImg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent z-10" />

          <div className="relative z-20 max-w-4xl flex flex-col items-center gap-6">

            <div className="px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              Next-Gen Fitness Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
              FORGE YOUR ULTIMATE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600">
                BODY & MIND
              </span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-2xl font-light">
              Data-driven workout routines and daily habit tracking engineered for serious transformation.
            </p>
            <button 
              onClick={() => handleTabChange("Dashboard")}
              className="mt-4 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-lg rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group cursor-pointer">
              <span>Start Training</span>
              <Zap size={20} className="fill-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>

          </div>
        </section>
        )}

        {activeTab === 'Dashboard' && (
        <div key={`${activeTab}-${dashboardKey}`} className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-fadeIn">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                ATHLETE DASHBOARD
              </h1>
              <p className="text-slate-400 mt-1 font-light">Welcome back, Kesha! Here is your daily performance overview.</p>
            </div>
            <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3">
              <Calendar size={18} className="text-orange-500" />
              <span className="text-sm font-semibold text-slate-300">
                {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl backdrop-blur-md relative overflow-hidden group hover:border-orange-500/40 transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Calories</span>
                <div className="p-2 bg-orange-500/10 text-orange-500 rounded-lg group-hover:scale-110 transition-transform">
                  <Flame size={20} />
                </div>
              </div>
              <p className="text-3xl font-black">1,850 <span className="text-xs font-normal text-slate-500">kcal</span></p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className={`bg-orange-500 h-full w-[77%] ${animateBars ? 'animate-grow-right' : ''}`} />
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl backdrop-blur-md relative overflow-hidden group hover:border-sky-500/40 transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hydration</span>
                <div className="p-2 bg-sky-500/10 text-sky-400 rounded-lg group-hover:scale-110 transition-transform">
                  <Droplets size={20} />
                </div>
              </div>
              <p className="text-3xl font-black">2.4 <span className="text-xs font-normal text-slate-500">/ 3.0 L</span></p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className={`bg-sky-400 h-full w-[80%] ${animateBars ? 'animate-grow-right' : ''}`} />
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl backdrop-blur-md relative overflow-hidden group hover:border-amber-500/40 transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Workout Time</span>
                <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg group-hover:scale-110 transition-transform">
                  <Activity size={20} />
                </div>
              </div>
              <p className="text-3xl font-black">45 <span className="text-xs font-normal text-slate-500">mins</span></p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className={`bg-amber-500 h-full w-[60%] ${animateBars ? 'animate-grow-right' : ''}`} />
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl backdrop-blur-md relative overflow-hidden group hover:border-emerald-500/40 transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Current Streak</span>
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg group-hover:scale-110 transition-transform">
                  <Trophy size={20} />
                </div>
              </div>
              <p className="text-3xl font-black">12 <span className="text-xs font-normal text-slate-500">Days</span></p>
              <p className="text-xs text-emerald-400 mt-2 font-medium">🔥 Personal Best!</p>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Weekly Activity</h2>
                <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full">Target: 5 Days</span>
              </div>

              <div className="flex items-end justify-between gap-3 h-48 pt-6 px-2">
                {[
                  { day: 'Mon', h: '60%', active: true },
                  { day: 'Tue', h: '85%', active: true },
                  { day: 'Wed', h: '40%', active: true },
                  { day: 'Thu', h: '100%', active: true },
                  { day: 'Fri', h: '75%', active: true },
                  { day: 'Sat', h: '20%', active: false },
                  { day: 'Sun', h: '0%', active: false },
                ].map((item, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                    <div className="w-full bg-slate-800 rounded-t-xl h-full flex items-end p-1 overflow-hidden">
                      <div 
                        style={{ height: item.h }} 
                        className={`w-full rounded-lg transition-all duration-500 group-hover:brightness-125 ${
                          animateBars ? 'animate-grow-up' : ''
                        } ${
                          item.active ? 'bg-gradient-to-t from-orange-600 to-amber-400' : 'bg-slate-700'
                        }`} 
                      />
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md flex flex-col">
              <h2 className="text-xl font-bold mb-4">Today's Routine</h2>
              
              <div className="space-y-3 flex-1">
                <div className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-emerald-400" />
                    <div>
                      <p className="text-sm font-semibold line-through text-slate-500">Bench Press</p>
                      <p className="text-xs text-slate-600">4 Sets x 10 Reps</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 font-mono">Done</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-emerald-400" />
                    <div>
                      <p className="text-sm font-semibold line-through text-slate-500">Incline Dumbbell Press</p>
                      <p className="text-xs text-slate-600">3 Sets x 12 Reps</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 font-mono">Done</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-950/60 border border-orange-500/30 bg-orange-500/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Circle size={20} className="text-orange-500" />
                    <div>
                      <p className="text-sm font-semibold text-white">Cable Flyes</p>
                      <p className="text-xs text-slate-400">3 Sets x 15 Reps</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-orange-500/20 text-orange-400 font-mono">Next</span>
                </div>
              </div>

              <button className="w-full mt-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold rounded-xl transition-colors cursor-pointer">
                View Full Plan
              </button>
            </div>

          </div>

        </div>
        )}

        {activeTab === "Workouts" && (
          <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
              <div>
                <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                  WORKOUT ROUTINES
                </h1>
                <p className="text-slate-400 mt-1 font-light">Select a training split and start logging your progress.</p>
              </div>

              <div className="flex gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                {['All', 'Push', 'Pull', 'Legs'].map((filter) => (
                <button
                  key={filter}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer bg-orange-500 text-slate-950 shadow-md shadow-orange-500/20"
              >
                  {filter}
                </button>
                ))}
              </div>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md hover:border-orange-500/50 transition-all group flex flex-col justify-between ">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-full text-xs font-semibold">
                    Hypertrophy
                  </span>
                  <span className="text-xs text-slate-500 font-medium">45-60 min</span>
                </div>

                <h3 className="text-2xl font-black text-white group-hover:text-orange-400 transition-colors">
                  Chest & Triceps Focus
                </h3>
                <p className="text-slate-400 text-sm mt-2 font-light">
                  Heavy compound presses combined with targeted tricep isolation.
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Barbell Bench Press</span>
                    <span className="text-slate-500 font-mono">4 x 8-10</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Incline Dumbell Press</span>
                    <span className="text-slate-500 font-mono">3 x 10-12</span>
                  </div>                
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Cable Chest Flyes</span>
                    <span className="text-slate-500 font-mono">3 x 15</span>
                  </div>                
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Tricep Rope Pushdowns</span>
                    <span className="text-slate-500 font-mono">4 x 12-15</span>
                  </div>                
                </div>
              </div>

                
              <button className="w-full mt-6 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer animate-pulse">
                <Dumbbell size={18} />
                <span>Start Session</span>
              </button>
            </div>
            
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md hover:border-amber-500/50 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-semibold">
                    Strength
                  </span>
                  <span className="text-xs text-slate-500 font-medium">60-75 min</span>
                </div>  

                <h3 className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors"> 
                  Back & Biceps Power
                </h3>
                <p className="text-slate-400 text-sm mt-2 font-light">
                  Heavy deadlifts, row variations and arm development.
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4">
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Conventional Deadlift</span>
                    <span className="text-slate-500 font-mono">3 x 5</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Lat Pulldowns</span>
                    <span className="text-slate-500 font-mono">4 x 10</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Seated Cable Rows</span>
                    <span className="text-slate-500 font-mono">3 x 12</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Barbell Bicep Curls</span>
                    <span className="text-slate-500 font-mono">3 x 10</span>
                  </div>
                </div>
              </div>  

              <button className="w-full mt-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Dumbbell size={18}/>
                <span>Start Session</span>
              </button>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md hover:border-amber-500/50 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-semibold">
                    Endurance
                  </span>
                  <span className="text-xs text-slate-500 font-medium">50 min</span>
                </div>  

                <h3 className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors"> 
                  Legs & Core Crusher
                </h3>
                <p className="text-slate-400 text-sm mt-2 font-light">
                  High volume lower body movements with abdominal finisher.
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4">
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Barbell Back Squat</span>
                    <span className="text-slate-500 font-mono">4 x 8</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Romanian Deadlift</span>
                    <span className="text-slate-500 font-mono">3 x 10</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Leg Press</span>
                    <span className="text-slate-500 font-mono">3 x 15</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300"> 
                    <span>Hanging Leg Raises</span>
                    <span className="text-slate-500 font-mono">4 x 15</span>
                  </div>
                </div>
              </div>  

              <button className="w-full mt-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Dumbbell size={18}/>
                <span>Start Session</span>
              </button>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md hover:border-rose-500/50 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-full text-xs font-semibold">
                    Power
                  </span>
                  <span className="text-xs text-slate-500 font-medium">40-50 min</span>
                </div>

                <h3 className="text-2xl font-black text-white group-hover:text-rose-400 transition-colors">
                  Shoulders & Core Blast
                </h3>
                <p className="text-slate-400 text-sm mt-2 font-light">
                  Overhead pressing power paired with a core stability finisher.
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Standing Overhead Press</span>
                    <span className="text-slate-500 font-mono">4 x 6-8</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Lateral Raises</span>
                    <span className="text-slate-500 font-mono">3 x 15</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Face Pulls</span>
                    <span className="text-slate-500 font-mono">3 x 15</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Plank Hold</span>
                    <span className="text-slate-500 font-mono">3 x 45s</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Dumbbell size={18}/>
                <span>Start Session</span>
              </button>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md hover:border-violet-500/50 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full text-xs font-semibold">
                    Full Body
                  </span>
                  <span className="text-xs text-slate-500 font-medium">55-65 min</span>
                </div>

                <h3 className="text-2xl font-black text-white group-hover:text-violet-400 transition-colors">
                  Full Body Circuit
                </h3>
                <p className="text-slate-400 text-sm mt-2 font-light">
                  Compound lifts across every muscle group for max efficiency.
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Trap Bar Deadlift</span>
                    <span className="text-slate-500 font-mono">4 x 6</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Pull-Ups</span>
                    <span className="text-slate-500 font-mono">3 x 8-10</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Dumbbell Lunges</span>
                    <span className="text-slate-500 font-mono">3 x 12</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Push-Ups</span>
                    <span className="text-slate-500 font-mono">3 x AMRAP</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Dumbbell size={18}/>
                <span>Start Session</span>
              </button>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-md hover:border-cyan-500/50 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full text-xs font-semibold">
                    Conditioning
                  </span>
                  <span className="text-xs text-slate-500 font-medium">30-40 min</span>
                </div>

                <h3 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors">
                  HIIT Cardio Burn
                </h3>
                <p className="text-slate-400 text-sm mt-2 font-light">
                  Fast-paced interval circuit built to torch calories and boost conditioning.
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Kettlebell Swings</span>
                    <span className="text-slate-500 font-mono">5 x 20</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Box Jumps</span>
                    <span className="text-slate-500 font-mono">5 x 10</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Battle Ropes</span>
                    <span className="text-slate-500 font-mono">5 x 30s</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Mountain Climbers</span>
                    <span className="text-slate-500 font-mono">5 x 30s</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Dumbbell size={18}/>
                <span>Start Session</span>
              </button>
            </div>
            
          </div>
          </div>
        )}

        
        
  {activeTab === "Habit Tracker" && (
  <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-fadeIn">
    
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
      <div>
        <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
          HABIT TRACKER
        </h1>
        <p className="text-slate-400 mt-1 font-light">Build discipline with daily tracking and consistency monitoring.</p>
      </div>

      <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3">
        <Trophy size={18} className="text-amber-400" />
        <span className="text-sm font-semibold text-slate-300">
          Monthly Goal: 85% Completed
        </span>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-2">Daily Completion</h2>
          <p className="text-xs text-slate-400 font-light mb-6">4 of 5 habits completed today</p>
          
          <div className="flex flex-col items-center justify-center my-4">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-orange-500 animate-circle-progress"
                  strokeDasharray="80, 100"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black">80%</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest">Done</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center justify-between mt-6">
          <div className="flex items-center gap-3">
            <Flame className="text-orange-500" size={24} />
            <div>
              <p className="text-sm font-bold text-white">12 Day Streak</p>
              <p className="text-xs text-slate-400">Keep it up!</p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-md bg-orange-500 text-slate-950 font-bold">Active</span>
        </div>
      </div>

      <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
        <h2 className="text-xl font-bold mb-6">Today's Habits</h2>

        <div className="space-y-3">
          
          <div className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-800 rounded-2xl group hover:border-slate-700 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl">
                <Droplets size={22} />
              </div>
              <div>
                <p className="text-base font-bold text-white">Drink 3L Water</p>
                <p className="text-xs text-slate-400">Hydration target for recovery</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-emerald-400 font-mono font-semibold">3.0 / 3.0 L</span>
              <CheckCircle2 size={24} className="text-emerald-400" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-800 rounded-2xl group hover:border-slate-700 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-orange-500/10 text-orange-400 rounded-xl">
                <Dumbbell size={22} />
              </div>
              <div>
                <p className="text-base font-bold text-white">Daily Workout</p>
                <p className="text-xs text-slate-400">Minimum 45 mins session</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-orange-400 font-mono font-semibold">45 Mins</span>
              <CheckCircle2 size={24} className="text-emerald-400" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-800 rounded-2xl group hover:border-slate-700 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-sky-500/10 text-sky-400 rounded-xl">
                <Flame size={22} />
              </div>
              <div>
                <p className="text-base font-bold text-white">2,500 kcal Intake</p>
                <p className="text-xs text-slate-400">Clean caloric surplus</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-sky-400 font-mono font-semibold">2,500 kcal</span>
              <CheckCircle2 size={24} className="text-emerald-400" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-800 rounded-2xl group hover:border-slate-700 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl">
                <Activity size={22} />
              </div>
              <div>
                <p className="text-base font-bold text-white">8 Hours Sleep</p>
                <p className="text-xs text-slate-400">Optimal muscle recovery</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-purple-400 font-mono font-semibold">8.2 Hours</span>
              <CheckCircle2 size={24} className="text-emerald-400" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950/60 border border-orange-500/30 bg-orange-500/5 rounded-2xl group transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl">
                <CheckSquare size={22} />
              </div>
              <div>
                <p className="text-base font-bold text-white">10 Min Stretching</p>
                <p className="text-xs text-slate-400">Post-workout mobility</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-amber-400 font-mono font-semibold">Pending</span>
              <Circle size={24} className="text-slate-600 group-hover:text-orange-500 transition-colors" />
            </div>
          </div>

        </div>
      </div>

    </div>

  </div>
)}

{activeTab === "Analytics" && (
  <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-fadeIn">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
      <div>
        <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
          PERFORMANCE ANALYTICS
        </h1>
        <p className="text-slate-400 mt-1 font-light">Track your volume growth, strength trends, and muscle group split.</p>
      </div>

      <div className="flex gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800"> 
        {["Weekly","Monthly","Yearly"].map((period,idx) => (
          <button
            key={period}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              idx === 0 ? "bg-orange-500 text-slate-950 shadow-md shadow-orange-500/20" : "text-slate-400 hover:text-white"
            }`}
          >
            {period}
          </button>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md flex flex-col justify-between">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold">Total Volume Load</h2>
            <p className="text-xs text-slate-400">Weight moved per week (kg)</p>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            +14.2% vs last month
          </span>
        </div>

        <div className="flex items-end justify-between gap-3 h-56 pt-6 px-2 border-b border-slate-800/80 pb-4">
          {[
            {week: "W1", vol: "12.400kg", h: "45%"},
            {week: "W2", vol: "14.400kg", h: "60%"},
            {week: "W3", vol: "13.800kg", h: "55%"},
            {week: "W4", vol: "16.500kg", h: "75%"},
            {week: "W5", vol: "18.100kg", h: "88%"},
            {week: "W6", vol: "19.800kg", h: "95%"},
          ].map((item,idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
              <span className="text-[10px] text-slate-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                {item.vol}
              </span>
              <div className="w-full bg-slate-800 rounded-t-xl h-48 flex items-end p-1 overflow-hidden">
                <AnimatedProgressBarH 
                  percentage={item.h} 
                  colorClass="w-full rounded-lg bg-gradient-to-t from-orange-600 via-amber-500 to-amber-400 group-hover:brightness-125" 
                />                      
              </div>
              <span className="text-xs text-slate-400 font-medium">{item.week}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-around pt-4 text-center">
          <div>
            <p className="text-xs text-slate-500">Avg Weekly Load</p>
            <p className="text-lg font-bold text-white font-mono"><AnimatedNumber suffix=" kg" value={15800}/></p>
          </div>
          <div className="border-r border-slate-800"/>
          <div>
            <p className="text-xs text-slate-500">Peak Volume</p>
            <p className="text-lg font-bold text-orange-400 font-mono"><AnimatedNumber suffix=" kg" value={19800}/></p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
          <h2 className="text-xl font-bold mb-4">Muscle Group Split</h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Chest & Triceps</span>
                <span className="text-orange-400 font-mono"><AnimatedNumber suffix=" %" value={35}/></span>
              </div>
              <AnimatedProgressBar percentage="35%" colorClass="bg-orange-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Back & Biceps</span>
                <span className="text-amber-400 font-mono"><AnimatedNumber suffix=" %" value={30}/></span>
              </div>
              <AnimatedProgressBar percentage="30%" colorClass="bg-amber-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Legs & Calves</span>
                <span className="text-emerald-400 font-mono"><AnimatedNumber suffix=" %" value={25}/></span>
              </div>
              <AnimatedProgressBar percentage="25%" colorClass="bg-emerald-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Shoulders & Abs</span>
                <span className="text-sky-400 font-mono"><AnimatedNumber suffix=" %" value={10}/></span>
              </div>
              <AnimatedProgressBar percentage="10%" colorClass="bg-sky-400" />
            </div>
          </div>                  
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="text-amber-400" size={20} />
            <h2 className="text-xl font-bold">Personal Records</h2>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
              <span className="text-sm font-semibold text-slate-300">Bench Press</span>
              <span className="text-sm font-bold text-orange-400 font-mono"><AnimatedNumber suffix=" kg" value={110}/></span>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
              <span className="text-sm font-semibold text-slate-300">Squat</span>
              <span className="text-sm font-bold text-amber-400 font-mono"><AnimatedNumber suffix=" kg" value={140}/></span>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
              <span className="text-sm font-semibold text-slate-300">Deadlift</span>
              <span className="text-sm font-bold text-emerald-400 font-mono"><AnimatedNumber suffix=" kg" value={175}/></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
        
        {activeTab === "Settings" && (
          <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-fadeIn">
            <div className="border-b border-slate-800 pb-6">
              <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                SETTINGS
              </h1>
              <p className="text-slate-400 mt-1 font-light">Manage your preferences, profile data and app configuration.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900/60 border border-s-lime-800 p-6 rounded-3xl backdrop-blur-md space-y-4">
                  <h2 className="text-xl font-bold text-white mb-4">Profile Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Display Name</label>
                      <input 
                        type="text"
                        defaultValue="Kerem"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Email</label>
                      <input 
                        type="email"
                        defaultValue="kerempermanow2@gmail.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md space-y-4">
                <h2 className="text-xl font-bold text-white mb-4">Fitness Goals</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Daily Calorie Target (kcal)</label>
                      <input 
                        type="number"
                        defaultValue="2400"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Daily Water Target (Liters)</label>
                      <input 
                        type="number"
                        step="0.1"
                        defaultValue="3.0"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md space-y-4">
                  <h2 className="text-xl font-bold text-white mb-4">Preferences</h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                      <div>
                        <p className="text-sm font-semibold text-white">Push Notifications</p>
                        <p className="text-xs text-slate-400">Receive daily reminders for workouts & habits.</p>
                      </div>
                      <input type="chechbox" defaultChecked className="accent-orange-500 w-5 h-5 cursor-pointer" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                      <div>
                        <p className="text-sm font-semibold text-white">Sound Effects</p>
                        <p className="text-xs text-slate-400">Play audio cues on completed routines.</p>
                      </div>
                      <input type="checkbox" className="accent-orange-500 w-5 h-5 cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl backdrop-blur-md flex flex-col justify-between h-fit space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">Account Actions</h2>
                  <p className="text-xs text-slate-400 mb-6">Manage your local storage data and session status.</p>

                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        localStorage.removeItem("apex_active_tab");
                        window.location.reload();
                      }}
                      className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    > 
                      Resert App Data
                    </button>
                    <button className="w-full py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold rounded-xl transition-colors cursor-pointer">
                      Sign Out
                    </button>
                  </div>
                </div>

                <button className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-orange-500/20 hover:scale-[1.2] active:scale-[0.98] transition-all cursor-pointer">
                      Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App; 
