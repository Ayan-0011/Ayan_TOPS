import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast';

const Header = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handlelogout = () => {
    sessionStorage.clear();
    toast.success("Logout successful")
    navigate('/')
  }

  const link = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium ${isActive ? 'bg-white text-teal-900' : 'text-teal-100 hover:bg-teal-800'}`

  return (
    <header className="sticky top-0 z-20 bg-teal-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <span className="text-lg font-bold">CRUD Admin</span>
        <button className="sm:hidden" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 sm:flex sm:w-auto sm:flex-row sm:items-center`}>
          <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
          <NavLink to="/manage_user" className={link}>Manage Users</NavLink>
          <button onClick={handlelogout} className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium hover:bg-rose-700">Logout</button>
        </nav>
      </div>
    </header>
  )
}

export default Header
