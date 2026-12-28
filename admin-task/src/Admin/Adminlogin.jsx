import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ShieldCheck, Mail, LockKeyhole, ArrowRight } from 'lucide-react';
const API = 'http://localhost:3000';


export default function Adminlogin() {
    
    const [form, setForm] = useState({ email: 'admin@gmail.com', password: '1234' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const submit = async (e) => {
        e.preventDefault();
        if (!form.email || !form.password) return toast.error('Please enter email and password');
        try {
            setLoading(true);
            const { data } = await axios.get(`${API}/admin`);
            const admin = data.find((item) => item.email === form.email);

            if (!admin) return toast.error('Admin email not found');
            if (String(admin.password) !== form.password) return toast.error('Incorrect password');

            sessionStorage.setItem('s_aid', admin.id);
            sessionStorage.setItem('s_email', admin.email);
            toast.success('Login successful');
            navigate('/dashboard');
        } catch {
            toast.error('Unable to connect to server. Start JSON Server.');
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="flex min-h-screen bg-white">
            <div className="relative hidden w-1/2 overflow-hidden bg-[#171d35] p-12 text-white lg:flex lg:flex-col lg:justify-between">
                <div className="absolute -right-28 -top-28 h-[430px] w-[430px] rounded-full border border-white/10" />
                <div className="absolute -bottom-40 -left-24 h-[480px] w-[480px] rounded-full border border-white/10" />
                <div className="relative flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-500">
                        <ShieldCheck size={24} />
                    </div>
                    <span className="text-xl font-bold">Userspace</span>
                </div>
                <div className="relative max-w-lg">
                    <div className="mb-5 inline-flex rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-semibold text-indigo-200">
                        ADMINISTRATION MADE SIMPLE
                    </div>
                    <h1 className="text-5xl font-bold leading-[1.15] tracking-tight">
                        Manage your team with <span className="text-indigo-300">clarity.</span>
                    </h1>
                    <p className="mt-5 max-w-md text-base leading-7 text-slate-400">
                        A clean, focused workspace to add, update and manage your users from one place.
                    </p>
                    <div className="mt-10 flex gap-8">
                        <div>
                            <p className="text-2xl font-bold">01</p>
                            <p className="mt-1 text-xs text-slate-400">Simple workflow</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">CRUD</p>
                            <p className="mt-1 text-xs text-slate-400">Complete control</p>
                        </div>
                    </div>
                </div>
                <p className="relative text-xs text-slate-500">
                    © {new Date().getFullYear()} Userspace. All rights reserved.
                </p>
            </div>
            <div className="flex flex-1 items-center justify-center px-5 py-12">
                <div className="w-full max-w-[420px]">
                    <div className="mb-8 lg:hidden">
                        <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-indigo-600 text-white">
                            <ShieldCheck />
                        </div>
                        <p className="text-xl font-bold">Userspace</p>
                    </div>
                    <p className="mb-2 text-sm font-semibold text-indigo-600">WELCOME BACK</p>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Admin sign in</h2>
                    <p className="mt-2 text-sm text-slate-500">Enter your credentials to access the dashboard.</p>
                    <form onSubmit={submit} className="mt-9 space-y-5">
                        <label className="block">
                            <span className="mb-2 block text-sm font-semibold text-slate-700">Email address</span>
                            <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    className="field pl-11"
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={change}
                                    placeholder="admin@example.com"
                                    required
                                />
                            </div>
                        </label>
                        <label className="block">
                            <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
                            <div className="relative">
                                <LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    className="field pl-11"
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={change}
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                        </label>
                        <button
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                            {loading ? 'Signing in...' : 'Sign in to dashboard'}
                            <ArrowRight size={17} />
                        </button>
                    </form>
                    <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Demo credentials</p>
                        <p className="mt-2 text-sm text-slate-700">
                            Email: <b>admin@gmail.com</b>
                        </p>
                        <p className="mt-1 text-sm text-slate-700">
                            Password: <b>1234</b>
                        </p>
                    </div>
                    <p className="mt-8 text-center text-xs text-slate-400">Secure access · Admin workspace</p>
                </div>
            </div>
        </div>
    );
}
