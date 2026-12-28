import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Users, UserPlus, Activity, ArrowUpRight, Plus, ArrowRight, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import PageTitle from '../components/PageTitle';
const API = 'http://localhost:3000';
export default function Dashbord() {


    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const response = await axios.get(`${API}/user`);
                setUsers(response.data);
            } catch {
                toast.error('Could not load users');
            }

            setLoading(false);
        };

        loadUsers();
    }, []);

    const stats = [
        {
            label: 'Total users',
            value: users.length,
            detail: 'All registered users',
            Icon: Users,
            iconBg: 'bg-indigo-50',
            iconColor: 'text-indigo-600',
        },
        {
            label: 'With photo',
            value: users.filter((u) => u.image).length,
            detail: 'Users with a profile image',
            Icon: UserPlus,
            iconBg: 'bg-emerald-50',
            iconColor: 'text-emerald-600',
        },
        {
            label: 'Workspace status',
            value: 'Active',
            detail: 'Your panel is operational',
            Icon: Activity,
            iconBg: 'bg-amber-50',
            iconColor: 'text-amber-600',
        },
    ];
    return (
        <>
            <PageTitle
                title="Dashboard overview"
                description="A quick snapshot of your user management workspace."
                action={
                    <Link
                        to="/add_user"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 hover:bg-indigo-700"
                    >
                        <Plus size={17} /> Add new user
                    </Link>
                }
            />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map(({ label, value, detail, Icon, iconBg, iconColor }) => (
                    <div className="card p-5" key={label}>
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">{label}</p>
                                <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
                                <p className="mt-1 text-xs text-slate-400">{detail}</p>
                            </div>
                            <div className={`grid h-11 w-11 place-items-center rounded-xl ${iconBg} ${iconColor}`}>
                                <Icon size={20} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-7 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
                <section className="card overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
                        <div>
                            <h2 className="font-bold text-slate-900">Recently added users</h2>
                            <p className="mt-1 text-xs text-slate-400">Your latest user records</p>
                        </div>
                        <Link
                            to="/manage_user"
                            className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                            View all <ArrowUpRight size={15} />
                        </Link>
                    </div>
                    {loading ? (
                        <p className="p-8 text-center text-sm text-slate-400">Loading users...</p>
                    ) : users.length === 0 ? (
                        <p className="p-8 text-center text-sm text-slate-400">No users found. Add your first user.</p>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {users
                                .slice(-5)
                                .reverse()
                                .map((u) => (
                                    <div key={u.id} className="flex items-center gap-3 px-5 py-3.5 sm:px-6">
                                        <img
                                            src={
                                                u.image ||
                                                `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=e0e7ff&color=4338ca`
                                            }
                                            onError={(e) => {
                                                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=e0e7ff&color=4338ca`;
                                            }}
                                            className="h-10 w-10 rounded-full object-cover"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold text-slate-800">{u.name}</p>
                                            <p className="truncate text-xs text-slate-400">{u.email}</p>
                                        </div>
                                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                                            Active
                                        </span>
                                    </div>
                                ))}
                        </div>
                    )}
                </section>
                <section className="card p-5 sm:p-6">
                    <h2 className="font-bold text-slate-900">Quick actions</h2>
                    <p className="mt-1 text-xs text-slate-400">Common tasks to help you get started.</p>
                    <div className="mt-5 space-y-3">
                        <Link
                            to="/add_user"
                            className="group flex items-center gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-100 hover:bg-indigo-50/50"
                        >
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                                <UserPlus size={19} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-slate-800">Create a user</p>
                                <p className="mt-0.5 text-xs text-slate-400">Add a new user to your directory</p>
                            </div>
                            <ArrowRight size={17} className="text-slate-300 group-hover:text-indigo-600" />
                        </Link>
                        <Link
                            to="/manage_user"
                            className="group flex items-center gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-100 hover:bg-indigo-50/50"
                        >
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                                <Users size={19} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-slate-800">Manage users</p>
                                <p className="mt-0.5 text-xs text-slate-400">View, edit or remove user records</p>
                            </div>
                            <ArrowRight size={17} className="text-slate-300 group-hover:text-indigo-600" />
                        </Link>
                    </div>
                    <div className="mt-5 rounded-xl bg-[#f6f7ff] p-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-900">
                            <Mail size={16} /> Keep records up to date
                        </div>
                        <p className="mt-1.5 text-xs leading-5 text-indigo-700/70">
                            Review your directory regularly and make sure contact details are accurate.
                        </p>
                    </div>
                </section>
            </div>
        </>
    );
}
