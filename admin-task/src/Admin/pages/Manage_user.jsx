import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Search, Plus, Pencil, Trash2, Users, RefreshCw, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import PageTitle from '../components/PageTitle';
import UserForm from '../components/UserForm';
const API = 'http://localhost:3000';
export default function Manage_user() {
    const [users, setUsers] = useState([]);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const [modal, setModal] = useState(null);
    const [saving, setSaving] = useState(false);
    const [page, setPage] = useState(1);
    // open the Add modal when coming from dashboard or sidebar
    useEffect(() => {
        if (location.state?.openAdd) {
            setModal({});
            navigate('.', { replace: true, state: null });
        }
    }, [location.state, navigate]);
    // same modal for add (no id) and edit (has id)
    const save = async (values) => {
        try {
            setSaving(true);
            if (modal.id) {
                await axios.put(`${API}/user/${modal.id}`, { ...modal, ...values });
                toast.success('User updated successfully');
            } else {
                await axios.post(`${API}/user`, { id: new Date().getTime().toString(), ...values });
                toast.success('User added successfully');
            }
            setModal(null);
            fetchUsers();
        } catch {
            toast.error('Unable to save user');
        } finally {
            setSaving(false);
        }
    };
    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${API}/user`);
            setUsers(data);
        } catch {
            toast.error('Could not load users. Is JSON Server running?');
        } finally {
            setLoading(false);
        }
    }, []);
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);
    const filtered = useMemo(
        () => users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase())),
        [users, query],
    );
    const pages = Math.max(1, Math.ceil(filtered.length / 5));
    const current = Math.min(page, pages);
    const start = (current - 1) * 5;
    const remove = async (user) => {
        if (!window.confirm(`Delete ${user.name}? This action cannot be undone.`)) return;
        try {
            setDeleting(user.id);
            await axios.delete(`${API}/user/${user.id}`);
            setUsers((prev) => prev.filter((u) => u.id !== user.id));
            toast.success('User deleted successfully');
        } catch {
            toast.error('Unable to delete user');
        } finally {
            setDeleting('');
        }
    };
    return (
        <>
            <PageTitle
                eyebrow="DIRECTORY / USERS"
                title="Manage users"
                description="View, search, edit and remove user records."
                action={
                    <button
                        onClick={() => setModal({})}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 hover:bg-indigo-700"
                    >
                        <Plus size={17} /> Add user
                    </button>
                }
            />
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
                <div className="card flex items-center gap-3 p-4">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                        <Users size={19} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">Total records</p>
                        <p className="text-xl font-bold text-slate-900">{users.length}</p>
                    </div>
                </div>
                <div className="card flex items-center gap-3 p-4">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                        <Mail size={19} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">With email</p>
                        <p className="text-xl font-bold text-slate-900">{users.filter((u) => u.email).length}</p>
                    </div>
                </div>
                <div className="card flex items-center gap-3 p-4">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600">
                        <Search size={19} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">Search results</p>
                        <p className="text-xl font-bold text-slate-900">{filtered.length}</p>
                    </div>
                </div>
            </div>
            <section className="card overflow-hidden">
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:px-6">
                    <div>
                        <h2 className="font-bold text-slate-900">User directory</h2>
                        <p className="mt-1 text-xs text-slate-400">All user profiles in one place</p>
                    </div>
                    <div className="flex gap-2">
                        <div className="relative min-w-0 flex-1 sm:w-64">
                            <Search size={16} className="absolute left-3 top-[20px] -translate-y-1/2 text-slate-400" />
                            <input
                                className="field py-2.5 pl-9 text-sm"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setPage(1);
                                }}
                                placeholder="Search name or email..."
                            />
                        </div>
                        <button
                            onClick={fetchUsers}
                            title="Refresh"
                            className="rounded-xl border border-slate-200 px-3 text-slate-500 hover:bg-slate-50"
                        >
                            <RefreshCw size={16} />
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-12 text-center text-sm text-slate-400">Loading user directory...</div>
                    ) : filtered.length === 0 ? (
                        <div className="p-12 text-center">
                            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-400">
                                <Users size={22} />
                            </div>
                            <p className="text-sm font-semibold text-slate-700">
                                {query ? 'No matching users' : 'No users yet'}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                                {query ? 'Try another name or email address.' : 'Add your first user to get started.'}
                            </p>
                        </div>
                    ) : (
                        <table className="w-full min-w-[680px] text-left">
                            <thead className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                <tr>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Email address</th>
                                    <th className="px-6 py-4">User ID</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filtered.slice(start, start + 5).map((u, index) => (
                                    <tr key={u.id} className="transition hover:bg-slate-50/70">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={
                                                        u.image ||
                                                        `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=e0e7ff&color=4338ca`
                                                    }
                                                    onError={(e) => {
                                                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=e0e7ff&color=4338ca`;
                                                    }}
                                                    alt={u.name}
                                                    className="h-10 w-10 rounded-full border border-slate-100 object-cover"
                                                />
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800">{u.name}</p>
                                                    <p className="mt-0.5 text-[11px] text-slate-400">
                                                        Member {start + index + 1}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-500">{u.email}</td>
                                        <td className="px-6 py-4">
                                            <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-500">
                                                {String(u.id).slice(0, 12)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => setModal(u)}
                                                    title="Edit user"
                                                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                                                >
                                                    <Pencil size={15} />
                                                </button>
                                                <button
                                                    onClick={() => remove(u)}
                                                    disabled={deleting === u.id}
                                                    title="Delete user"
                                                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40"
                                                >
                                                    {deleting === u.id ? (
                                                        <RefreshCw size={15} className="animate-spin" />
                                                    ) : (
                                                        <Trash2 size={15} />
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
                <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                    <span>
                        Showing {filtered.length} of {users.length} users
                    </span>
                    <div className="flex items-center gap-1">
                        <button
                            aria-label="Previous page"
                            onClick={() => setPage(current - 1)}
                            disabled={current === 1}
                            className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40"
                        >
                            <ChevronLeft size={15} />
                        </button>
                        <span className="px-2 font-semibold text-slate-600">
                            {current} / {pages}
                        </span>
                        <button
                            aria-label="Next page"
                            onClick={() => setPage(current + 1)}
                            disabled={current === pages}
                            className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40"
                        >
                            <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            </section>
            {modal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={modal.id ? 'Edit user' : 'Add user'}
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[18px]"
                    >
                        <UserForm
                            key={modal.id || 'new'}
                            initial={{ name: modal.name || '', email: modal.email || '', image: modal.image || '' }}
                            onSubmit={save}
                            onCancel={() => setModal(null)}
                            submitLabel={modal.id ? 'Save changes' : 'Create user'}
                            loading={saving}
                        />
                    </div>
                </div>
            )}
        </>
    );
}
