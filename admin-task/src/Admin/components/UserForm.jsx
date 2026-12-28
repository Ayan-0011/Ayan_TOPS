import { useState } from 'react';
import { ArrowLeft, ImagePlus, UserRound, Mail } from 'lucide-react';
export default function UserForm({
    initial = { name: '', email: '', image: '' },
    onSubmit,
    submitLabel = 'Save user',
    loading = false,
    onCancel,
}) {
    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState({});
    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const submit = (e) => {
        e.preventDefault();
        const next = {};
        if (!form.name.trim()) next.name = 'Name is required';
        if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address';
        if (form.image && !/^https?:\/\//i.test(form.image))
            next.image = 'Image URL must start with http:// or https://';
        setErrors(next);
        if (!Object.keys(next).length) onSubmit({ ...form, name: form.name.trim(), email: form.email.trim() });
    };
    return (
        <form onSubmit={submit} className="card overflow-hidden">
            <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
                <h2 className="font-bold text-slate-900">User information</h2>
                <p className="mt-1 text-xs text-slate-400">
                    Fill in the details below. Fields marked with * are required.
                </p>
            </div>
            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Full name <b className="text-rose-500">*</b>
                    </span>
                    <div className="relative">
                        <UserRound size={17} className="absolute left-3.5 top-[22px] -translate-y-1/2 text-slate-400" />
                        <input
                            autoFocus
                            className="field pl-10"
                            name="name"
                            value={form.name}
                            onChange={change}
                            placeholder="Enter full name"
                        />
                        {errors.name && <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>}
                    </div>
                </label>
                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Email address <b className="text-rose-500">*</b>
                    </span>
                    <div className="relative">
                        <Mail size={17} className="absolute left-3.5 top-[22px] -translate-y-1/2 text-slate-400" />
                        <input
                            className="field pl-10"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={change}
                            placeholder="name@example.com"
                        />
                        {errors.email && <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>}
                    </div>
                </label>
                <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Profile image URL <span className="font-normal text-slate-400">(optional)</span>
                    </span>
                    <div className="relative">
                        <ImagePlus size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            className="field pl-10"
                            type="url"
                            name="image"
                            value={form.image}
                            onChange={change}
                            placeholder="https://example.com/photo.jpg"
                        />
                        {errors.image && <p className="mt-1.5 text-xs text-rose-500">{errors.image}</p>}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400">
                        Paste a publicly accessible image URL. If empty, an avatar will be generated.
                    </p>
                </label>
                {form.image && (
                    <div className="sm:col-span-2">
                        <p className="mb-2 text-xs font-semibold text-slate-500">Image preview</p>
                        <img
                            src={form.image}
                            onError={(e) => (e.currentTarget.style.display = 'none')}
                            onLoad={(e) => (e.currentTarget.style.display = 'block')}
                            className="h-16 w-16 rounded-xl border border-slate-200 object-cover"
                            alt="Profile preview"
                        />
                    </div>
                )}
            </div>
            <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:px-7">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                    Cancel
                </button>
                <button
                    disabled={loading}
                    className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/15 hover:bg-indigo-700 disabled:opacity-60"
                >
                    {loading ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
