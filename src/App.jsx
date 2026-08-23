import { useState, useEffect } from 'react'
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
  const [activeTab, setActiveTab] = useState("Home")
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
                <img src={ProfileImg} alt="Profile" className="w-full h-full bg-cover rounded-full" />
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
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">WORKOUTS</h1>
            <p className="text-slate-400">All training programs and exercise guides.</p>
          </section>
        )}
        
        {activeTab === "Habit Tracker" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">HABIT TRACKER</h1>
            <p className="text-slate-400">Daily tracking of water, calorie, and workout streaks.</p>
          </section>
        )}
        
        {activeTab === "Analytics" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">ANALYTICS</h1>
            <p className="text-slate-400">Weekly and monthly progress charts.</p>
          </section>
        )}
        
        {activeTab === "Settings" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">SETTINGS</h1>
            <p className="text-slate-400">Profile, notification, and system settings.</p>
          </section>
        )}

      </main>
    </div>
  )
}

export default App;