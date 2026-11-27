
import React from 'react'
import { Link } from 'react-router'
import {
  GraduationCap,
  Home,
  FileText,
  Info,
  Search
} from 'lucide-react'

function SubNavbar() {
  return (
    <nav className="sticky top-3 z-50 w-[95%] md:w-[85%] mx-auto
      bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600
      rounded-2xl md:rounded-full px-4 md:px-8 py-3
      shadow-xl shadow-blue-900/20 border border-white/20">

      <div className="flex items-center justify-between gap-3">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-white/20 p-2 rounded-xl">
            <GraduationCap className="text-white w-7 h-7" />
          </div>

          <div>
            <h1 className="font-bold text-lg md:text-2xl text-white
              black-ops-one-regular leading-none">
              TGPQuestionPaper
            </h1>
            <p className="text-blue-100 text-[10px] md:text-xs mt-1">
              Your Exam Preparation Partner
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-white">
          <Link to="/" className="flex items-center gap-2 hover:text-yellow-300 transition">
            <Home size={18} />
            Home
          </Link>

          <Link to="/question-papers" className="flex items-center gap-2 hover:text-yellow-300 transition">
            <FileText size={18} />
            Question Papers
          </Link>

          <Link to="/about" className="flex items-center gap-2 hover:text-yellow-300 transition">
            <Info size={18} />
            About
          </Link>
        </div>

        <button className="flex items-center gap-2 bg-white text-blue-700
          px-3 md:px-5 py-2 rounded-full font-semibold text-sm
          hover:bg-yellow-400 hover:text-blue-900 transition-all
          duration-300 hover:scale-105 shadow-md">
          <Search size={17} />
          <span className="hidden sm:inline">Search</span>
        </button>

      </div>
    </nav>
  )
}

export default SubNavbar
