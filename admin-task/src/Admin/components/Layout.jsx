import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    UserPlus,
    Users,
    LogOut,
    Bell,
    Search,
    ChevronDown,
    Menu,
    X,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
export default function Layout() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const logout = () => {
        sessionStorage.clear();
        toast.success('You have been logged out');
        navigate('/');
    };
    const nav = [
        ['Dashboard', '/dashboard', LayoutDashboard],
        ['Add user', '/add_user', UserPlus],
        ['Manage users', '/manage_user', Users],
    ];
    return (
        <div className="min-h-screen bg-[#f7f8fc] md:flex">
            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col bg-[#171d35] px-5 py-6 transition-transform md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="mb-10 flex items-center justify-between px-1">
                    <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500 text-white">
                            <ShieldCheck size={22} />
                        </div>
                        <div>
                            <p className="text-lg font-bold tracking-tight text-white">Userspace</p>
                            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-500">
                                Admin panel
                            </p>
                        </div>
                    </div>
                    <button className="text-slate-400 md:hidden" onClick={() => setOpen(false)}>
                        <X />
                    </button>
                </div>
                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">Workspace</p>
                <nav className="space-y-1">
                    {nav.map(([label, path, Icon]) => (
                        <NavLink
                            key={path}
                            to={path}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={18} />
                            {label}
                        </NavLink>
                    ))}
                </nav>
                <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        System status
                    </div>
                    <p className="text-xs leading-5 text-slate-400">Your user management workspace is ready.</p>
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-white/10 px-1 pt-5">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-400/20 text-sm font-bold text-indigo-200">
                        A
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white">Administrator</p>
                        <p className="truncate text-xs text-slate-500">{sessionStorage.getItem('s_email')}</p>
                    </div>
                    <button
                        onClick={logout}
                        title="Logout"
                        className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                        <LogOut size={17} />
                    </button>
                </div>
            </aside>
            {open && (
                <button
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-30 bg-slate-950/40 md:hidden"
                />
            )}
            <div className="min-w-0 flex-1 md:ml-[250px]">
                <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/70 bg-white/90 px-5 backdrop-blur md:px-9">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setOpen(true)}
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                        >
                            <Menu size={20} />
                        </button>
                        <div>
                            <p className="text-sm font-semibold text-slate-800">Welcome back, Admin</p>
                            <p className="hidden text-xs text-slate-400 sm:block">
                                Here’s what’s happening with your workspace.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="hidden items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-400 sm:flex">
                            <Search size={15} /> Admin workspace
                        </div>
                        <button className="relative rounded-xl border border-slate-100 p-2.5 text-slate-500">
                            <Bell size={17} />
                            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
                        </button>
                        <div className="hidden h-8 w-px bg-slate-200 sm:block" />
                        <div className="hidden items-center gap-2 sm:flex">
                            <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-600">
                                A
                            </div>
                            <ChevronDown size={15} className="text-slate-400" />
                        </div>
                    </div>
                </header>
                <main className="mx-auto min-h-[calc(100vh-145px)] max-w-[1440px] px-4 py-7 sm:px-6 lg:px-9">
                    <Outlet />
                </main>
                <footer className="border-t border-slate-200/70 bg-white px-5 py-5 text-center text-xs text-slate-400 md:px-9 md:text-left">
                    © {new Date().getFullYear()} Userspace Admin. Built for simple, efficient user management.
                </footer>
            </div>
        </div>
    );
}
