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
} from 'lucide-react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <header className="fixed left-0 top-0 h-full w-16 hover:w-64 bg-slate-950 border-r border-slate-800/80 transition-all duration-500 ease-in-out z-50 group overflow-hidden">   
        <nav className="flex flex-col gap-4 p-4 mt-10">
          <div className="absolute bottom-6 left-0 w-full px-4 flex items-center">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="col-start-1 row-start-1 w-8 h-8  group-hover:scale-150 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center font-bold text-sm border border-orange-500/30 transition-all duration-500">
                <img src={ProfileImg} alt="Profile" className="w-full h-full bg-cover rounded-full" />
              </div>
              <span className="col-start-1 row-start-1 opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-medium text-sm text-slate-300 ml-10">
                Kesha
              </span>
            </div>
          </div>
          

          <div className="relative flex items-center rounded-lg mb-5">
            <div className="grid place-items-start">
              <Zap 
                size={40} 
                className="col-start-1 row-start-1 text-orange-500 fill-orange-500/20 opacity-100 group-hover:opacity-0 transition-all duration-500 transform group-hover:scale-75" 
              />
              <h1 className="col-start-1 row-start-1 opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-black text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                APEX CORE
              </h1>
            </div>
          </div>

          <ul className="flex flex-col gap-4">
            <li className="relative flex items-center text-slate-400 hover:text-orange-500 cursor-pointer p-2 rounded-lg transition-colors">
              <div className="grid place-items-start">
                <LayoutDashboard 
                  size={24} 
                  className="col-start-1 row-start-1 opacity-100 group-hover:opacity-0 transition-all duration-500 transform group-hover:scale-75" 
                />
                <span className="col-start-1 row-start-1 opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-medium transform group-hover:translate-x-2">
                  Dashboard
                </span>
              </div>
            </li>

            <li className="relative flex items-center text-slate-400 hover:text-orange-500 cursor-pointer p-2 rounded-lg transition-colors">
              <div className="grid place-items-start">
                <Dumbbell 
                  size={24} 
                  className="col-start-1 row-start-1 opacity-100 group-hover:opacity-0 transition-all duration-500 transform group-hover:scale-75" 
                />
                <span className="col-start-1 row-start-1 opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-medium transform group-hover:translate-x-2">
                  Workouts
                </span>
              </div>
            </li>

            <li className="relative flex items-center text-slate-400 hover:text-orange-500 cursor-pointer p-2 rounded-lg transition-colors">
              <div className="grid place-items-start">
                <CheckSquare 
                  size={24} 
                  className="col-start-1 row-start-1 opacity-100 group-hover:opacity-0 transition-all duration-500 transform group-hover:scale-75" 
                />
                <span className="col-start-1 row-start-1 opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-medium transform group-hover:translate-x-2">
                  Habit Tracker
                </span>
              </div>
            </li>

            <li className="relative flex items-center text-slate-400 hover:text-orange-500 cursor-pointer p-2 rounded-lg transition-colors">
              <div className="grid place-items-start">
                <LineChart 
                  size={24} 
                  className="col-start-1 row-start-1 opacity-100 group-hover:opacity-0 transition-all duration-500 transform group-hover:scale-75" 
                />
                <span className="col-start-1 row-start-1 opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-medium transform group-hover:translate-x-2">
                  Analytics
                </span>
              </div>
            </li>

            <li className="relative flex items-center text-slate-400 hover:text-orange-500 cursor-pointer p-2 rounded-lg transition-colors">
              <div className="grid place-items-start">
                <Settings
                  size={24} 
                  className="col-start-1 row-start-1 opacity-100 group-hover:opacity-0 transition-all duration-500 transform group-hover:scale-75" 
                />
                <span className="col-start-1 row-start-1 opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-medium transform group-hover:translate-x-2">
                  Settings
                </span>
              </div>
            </li>
                        
          </ul>
        </nav>
      </header>

<main className="ml-16 min-h-screen bg-slate-950 text-white relative">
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
      <button className="mt-4 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-bold text-lg rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group cursor-pointer">
        <span>Start Training</span>
        <Zap size={20} className="fill-slate-950 group-hover:translate-x-1 transition-transform" />
      </button>

    </div>
  </section>
</main>
    </div>
  )}

export default App
