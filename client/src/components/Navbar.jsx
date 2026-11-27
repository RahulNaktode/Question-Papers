
import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import {
  GraduationCap,
  ChevronDown,
  Home,
  Phone,
  Menu,
  X,
  BookOpen
} from 'lucide-react'
import './../index.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const dropdownRef = useRef(null)
  const location = useLocation()

  const departments = [
    { name: 'CSE', path: '/cse' },
    { name: 'ECE', path: '/ece' },
    { name: 'EEE', path: '/eee' },
    { name: 'Mechanical', path: '/mechanical' },
    { name: 'Civil', path: '/civil' },
    { name: 'CSE-DS', path: '/ds' },
    { name: 'BioTech', path: '/biotech' },
    { name: 'Aero', path: '/aero' },
    { name: 'IT', path: '/it' },
    { name: 'First Year', path: '/firstyear' },
    { name: 'AIML', path: '/aiml' }
  ]

  useEffect(() => {
    setIsOpen(false)
    setMobileMenu(false)
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLink =
    "flex items-center gap-2 text-white font-medium hover:text-yellow-300 transition-all duration-300"

  return (
    <nav className="sticky top-3 z-50 w-[95%] md:w-[85%] mx-auto
      bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-600
      rounded-2xl md:rounded-full px-4 md:px-8 py-3
      shadow-xl shadow-blue-900/20 border border-white/20">

      <div className="flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-white/20 p-2 rounded-xl">
            <GraduationCap className="text-white w-7 h-7" />
          </div>

          <div>
            <h1 className="font-bold text-base md:text-2xl text-white
              leading-none black-ops-one-regular">
              TGPQuestionPaper
            </h1>
            <p className="text-blue-100 text-[10px] md:text-xs mt-1">
              Your Exam Preparation Partner
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">

          <Link to="/" className={navLink}>
            <Home size={18} />
            Home
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              className={`${navLink} py-2`}
            >
              <BookOpen size={18} />
              Department
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="absolute top-12 left-0 w-56 bg-white
                rounded-2xl shadow-2xl border border-gray-100
                p-2 animate-in fade-in zoom-in duration-200">

                <p className="px-3 py-2 text-xs font-bold text-gray-400 uppercase">
                  Select Department
                </p>

                <div className="grid grid-cols-2 gap-1">
                  {departments.map((dept) => (
                    <Link
                      key={dept.path}
                      to={dept.path}
                      className="px-3 py-2 rounded-lg text-sm
                        font-medium text-gray-700
                        hover:bg-blue-50 hover:text-blue-700
                        transition-all duration-200"
                    >
                      {dept.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/contact" className={navLink}>
            <Phone size={18} />
            Contact
          </Link>
        </div>

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="md:hidden text-white p-2 hover:bg-white/20 rounded-lg"
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {mobileMenu && (
        <div className="md:hidden mt-4 pt-4 border-t border-white/20
          flex flex-col gap-3">

          <Link to="/" className={navLink}>
            <Home size={18} /> Home
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`${navLink} justify-between`}
          >
            <span className="flex items-center gap-2">
              <BookOpen size={18} /> Department
            </span>
            <ChevronDown
              className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isOpen && (
            <div className="grid grid-cols-2 gap-2 bg-white/10 p-3 rounded-xl">
              {departments.map((dept) => (
                <Link
                  key={dept.path}
                  to={dept.path}
                  className="text-white text-sm p-2 rounded-lg
                    hover:bg-white/20 transition"
                >
                  {dept.name}
                </Link>
              ))}
            </div>
          )}

          <Link to="/contact" className={navLink}>
            <Phone size={18} /> Contact
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
