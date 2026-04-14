"use client";
import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import Link from "next/link";
import { Search, Plus, Shield } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

interface Plan {
    id: string;
    name_en: string;
    name_es: string;
    slug: string;
}

interface UserRow {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    role: string;
    created_at: string;
    plans: Plan | null;
}

interface Props {
    users: UserRow[];
    plans: Plan[];
}

const FIRST_NAMES = ["Carlos", "Ana", "Luis", "María", "Pedro", "Sofía", "Jorge", "Laura", "Andrés", "Valentina"];
const LAST_NAMES = ["García", "López", "Martínez", "Rodríguez", "Hernández", "Pérez", "González", "Sánchez", "Torres", "Ramírez"];

function randomStr(len: number) {
    return Math.random().toString(36).substring(2, 2 + len);
}

function generatePassword() {
    const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

function timeAgo(dateStr: string, lang: string) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return lang === "en" ? "Today" : "Hoy";
    if (days === 1) return lang === "en" ? "1 day ago" : "Hace 1 día";
    return lang === "en" ? `${days} days ago` : `Hace ${days} días`;
}

const ITEMS_PER_PAGE = 10;

export default function AdminUsersClient({ users, plans }: Props) {
    const { language } = useTranslation();
    const { showToast } = useToast();
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [planId, setPlanId] = useState("");
    const [loading, setLoading] = useState(false);
    const [planIndex, setPlanIndex] = useState(0);

    const filtered = users.filter(u =>
        `${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
    );
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

    function quickGenerate() {
        const fn = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
        const ln = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
        const em = `demo_${randomStr(5)}@gmail.com`;
        const pw = generatePassword();
        const plan = plans.length > 0 ? plans[planIndex % plans.length] : null;
        setFirstName(fn);
        setLastName(ln);
        setEmail(em);
        setPassword(pw);
        setPlanId(plan?.id ?? "");
        setPlanIndex(planIndex + 1);
    }

    async function createUser() {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/create-user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ firstName, lastName, email, password, planId: planId || null })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Error");
            showToast(`✅ Usuario creado: ${email} / ${password}`, "success");
            setShowModal(false);
            setFirstName(""); setLastName(""); setEmail(""); setPassword(""); setPlanId("");
        } catch (err) {
            showToast(err instanceof Error ? err.message : "Error al crear usuario", "error");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        {language === "en" ? "User Management" : "Gestión de Usuarios"}
                    </h1>
                    <p className="text-white/50 text-sm mt-1">
                        {language === "en" ? "Manage registered portal users" : "Administra los usuarios registrados en el portal"}
                    </p>
                </div>
                <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/80 transition-colors">
                    <Plus className="w-4 h-4" />
                    {language === "en" ? "Add User" : "Agregar Usuario"}
                </button>
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="text" placeholder={language === "en" ? "Search by name or email..." : "Buscar por nombre o email..."} value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-primary/50" />
            </div>

            <div className="rounded-xl border border-white/10 overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-white/5 text-white/50 text-left">
                        <tr>
                            <th className="px-4 py-3">{language === "en" ? "User" : "Usuario"}</th>
                            <th className="px-4 py-3">{language === "en" ? "Role" : "Rol"}</th>
                            <th className="px-4 py-3">Plan</th>
                            <th className="px-4 py-3">{language === "en" ? "Joined" : "Registro"}</th>
                            <th className="px-4 py-3">{language === "en" ? "Actions" : "Acciones"}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {paginated.map(u => (
                            <tr key={u.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                                            {(u.first_name?.[0] ?? "?").toUpperCase()}{(u.last_name?.[0] ?? "").toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-white font-medium">{u.first_name} {u.last_name}</p>
                                            <p className="text-white/40 text-xs">{u.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    {u.role === "admin"
                                        ? <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 w-fit"><Shield className="w-3 h-3" />Admin</span>
                                        : <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/50 w-fit">User</span>}
                                </td>
                                <td className="px-4 py-3 text-white/60 text-xs">
                                    {u.plans ? (language === "en" ? u.plans.name_en : u.plans.name_es) : <span className="text-white/30">{language === "en" ? "No Plan" : "Sin Plan"}</span>}
                                </td>
                                <td className="px-4 py-3 text-white/40 text-xs">{timeAgo(u.created_at, language)}</td>
                                <td className="px-4 py-3">
                                    <Link href={`/admin/users/${u.id}`} className="text-xs px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors">
                                        {language === "en" ? "View" : "Ver"}
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {totalPages > 1 && (
                <div className="flex items-center justify-between text-sm text-white/50">
                    <span>{language === "en" ? `Page ${page} of ${totalPages}` : `Página ${page} de ${totalPages}`}</span>
                    <div className="flex gap-2">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 transition-colors">{language === "en" ? "Previous" : "Anterior"}</button>
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 transition-colors">{language === "en" ? "Next" : "Siguiente"}</button>
                    </div>
                </div>
            )}

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
                    <div className="bg-[#0a0a1a] border border-white/10 rounded-xl p-6 w-full max-w-md space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-white font-bold text-lg">{language === "en" ? "Add User" : "Agregar Usuario"}</h2>
                            <button onClick={() => setShowModal(false)} className="text-white/40 hover:text-white">✕</button>
                        </div>
                        <button onClick={quickGenerate} className="w-full py-2 rounded-lg bg-primary/20 border border-primary/30 text-primary text-sm font-medium hover:bg-primary/30 transition-colors">
                            ⚡ {language === "en" ? "Quick Generate" : "Generar Demo"}
                        </button>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-white/50 text-xs">{language === "en" ? "First Name" : "Nombre"}</label>
                                <input value={firstName} onChange={e => setFirstName(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary/50" />
                            </div>
                            <div>
                                <label className="text-white/50 text-xs">{language === "en" ? "Last Name" : "Apellido"}</label>
                                <input value={lastName} onChange={e => setLastName(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary/50" />
                            </div>
                        </div>
                        <div>
                            <label className="text-white/50 text-xs">Email</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                        <div>
                            <label className="text-white/50 text-xs">{language === "en" ? "Password" : "Contraseña"}</label>
                            <div className="flex gap-2 mt-1">
                                <input type="text" value={password} onChange={e => setPassword(e.target.value)} className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary/50" />
                                <button onClick={() => setPassword(generatePassword())} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white text-sm transition-colors">🔄</button>
                            </div>
                        </div>
                        <div>
                            <label className="text-white/50 text-xs">Plan</label>
                            <select value={planId} onChange={e => setPlanId(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-primary/50">
                                <option value="">{language === "en" ? "No Plan" : "Sin Plan"}</option>
                                {plans.map(p => <option key={p.id} value={p.id}>{language === "en" ? p.name_en : p.name_es}</option>)}
                            </select>
                        </div>
                        <button onClick={createUser} disabled={loading} className="w-full py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/80 disabled:opacity-50 transition-colors">
                            {loading ? (language === "en" ? "Creating..." : "Creando...") : (language === "en" ? "Create User" : "Crear Usuario")}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}