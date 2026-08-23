import { useState } from 'react'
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
  BadgeCheck,
  Menu,
  X,
} from 'lucide-react'

function App() {
  const [activeTab,setActiveTab] = useState("Home")
  const [isAnimating, setIsAnimating] = useState(false)
  const [count, setCount] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Dumbbell, label: 'Workouts' },
    { icon: CheckSquare, label: 'Habit Tracker' },
    { icon: LineChart, label: 'Analytics' },
    { icon: Settings, label: 'Settings' },
  ]


  const handleTabChange = (tabName) => {
    if (isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      setActiveTab(tabName);
  },400)


  setTimeout(() => {
    setIsAnimating(false);
  }, 800);

  };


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
              <div className="col-start-1 row-start-1 w-8 h-8  group-hover:scale-150 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center font-bold text-sm border border-orange-500/30 transition-all duration-500">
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
            className="relative flex items-center rounded-lg mb-5">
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
              onClick={() => handleTabChange("DashBoard")}
              className="mt-4 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-lg rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group cursor-pointer">
              <span>Start Training</span>
              <Zap size={20} className="fill-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>

          </div>
        </section>


        {activeTab === "Dashboard" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">DASHBOARD</h1>
            <p className="text-slate-400">Canlı performans verileri ve aktif modüller burada görüntülenecek.</p>
          </section>
        )}


        
        {activeTab === "Workouts" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">WORKOUTS</h1>
            <p className="text-slate-400">Tüm antrenman programları ve egzersiz rehberleri.</p>
          </section>
        )}
        
        {activeTab === "Habit Tracker" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">HABIT TRACKER</h1>
            <p className="text-slate-400">Günlük su, kalori ve antrenman serisi (streak) takibi.</p>
          </section>
        )}
        
        {activeTab === "Analytics" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">ANALYTICS</h1>
            <p className="text-slate-400">Haftalık ve aylık gelişim grafikleri.</p>
          </section>
        )}
        
        {activeTab === "Settings" && (
          <section className="p-10 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black text-orange-500 mb-4">SETTINGS</h1>
            <p className="text-slate-400">Profil, bildirim ve sistem ayarları.</p>
          </section>
        )}

      </main>
    </div>
  )
}

export default App;