export default function PageTitle({ eyebrow = 'USER MANAGEMENT', title, description, action }) {
    return (
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                <p className="mb-2 text-[11px] font-bold tracking-[.18em] text-indigo-500">{eyebrow}</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[30px]">{title}</h1>
                <p className="mt-1.5 text-sm text-slate-500">{description}</p>
            </div>
            {action}
        </div>
    );
}
