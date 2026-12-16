
"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  LogOut,
  Search,
  RefreshCw,
  Users,
  Clock3,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type ContactRequest = {
  id: string;
  full_name: string;
  company: string | null;
  email: string;
  whatsapp: string | null;
  service: string;
  message: string;
  status: "nuevo" | "en_conversacion" | "cotizado" | "completado";
  created_at: string;
};

const statuses = [
  { value: "nuevo", label: "Nuevo" },
  { value: "en_conversacion", label: "En conversación" },
  { value: "cotizado", label: "Cotizado" },
  { value: "completado", label: "Completado" },
] as const;

export default function AdminPage() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [contacts, setContacts] = useState<ContactRequest[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState("");

  async function loadContacts() {
    setLoading(true);
    setError("");

    const { data, error: queryError } = await supabase
      .from("contact_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (queryError) {
      setError("No fue posible cargar los contactos.");
    } else {
      setContacts((data ?? []) as ContactRequest[]);
    }

    setLoading(false);
  }

  async function verifyAdmin() {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;

    if (!user) {
      setAuthenticated(false);
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !admin) {
      await supabase.auth.signOut();
      setAuthenticated(false);
      setError("Tu cuenta no tiene autorización de administrador.");
      return;
    }

    setUserEmail(user.email ?? "");
    setAuthenticated(true);
    await loadContacts();
  }

  useEffect(() => {
    void verifyAdmin();
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (loginError) {
  console.error("ERROR DE LOGIN:", loginError);
  setError(loginError.message);
  setLoading(false);
  return;
}

    await verifyAdmin();
    setLoading(false);
  }

  async function updateStatus(id: string, status: ContactRequest["status"]) {
    const { error: updateError } = await supabase
      .from("contact_requests")
      .update({ status })
      .eq("id", id);

    if (updateError) {
      setError("No se pudo actualizar el estado.");
      return;
    }

    setContacts((current) =>
      current.map((contact) =>
        contact.id === id ? { ...contact, status } : contact
      )
    );
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setAuthenticated(false);
    setContacts([]);
    setPassword("");
  }

  const filteredContacts = contacts.filter((contact) =>
    [
      contact.full_name,
      contact.email,
      contact.company ?? "",
      contact.service,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const newContacts = contacts.filter(
    (contact) => contact.status === "nuevo"
  ).length;

  const inProgress = contacts.filter(
    (contact) => contact.status === "en_conversacion"
  ).length;

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090914] px-5 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#101020] p-8">
          <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6F5DF4] text-2xl font-black">
            M
          </div>

          <p className="text-xs tracking-[0.3em] text-[#19B5A4]">
            MARIN STUDIOS
          </p>

          <h1 className="mt-3 text-3xl font-black">
            Panel administrativo
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/45">
            Accede con tu cuenta autorizada para administrar las solicitudes.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-white/65">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#090914] px-4 py-4 text-sm outline-none focus:border-[#6F5DF4]"
                placeholder="admin@ejemplo.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm text-white/65">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#090914] px-4 py-4 text-sm outline-none focus:border-[#6F5DF4]"
                placeholder="Tu contraseña"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              disabled={loading}
              className="w-full rounded-full bg-[#CDF920] px-6 py-4 font-bold text-[#101020] disabled:opacity-50"
            >
              {loading ? "Verificando..." : "Ingresar al panel"}
            </button>
          </form>

          <a href="/" className="mt-7 block text-center text-xs text-white/40 hover:text-white">
            Volver a MARIN STUDIOS
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090914] text-white">
      <header className="border-b border-white/10 bg-[#101020] px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-lg font-black tracking-widest">
              MARIN <span className="text-[#B4E1AA]">STUDIOS</span>
            </p>
            <p className="mt-1 text-xs text-white/40">ADMINISTRACIÓN</p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:border-[#6F5DF4]"
          >
            <LogOut size={16} /> Salir
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10">
          <p className="text-sm text-[#19B5A4]">PANEL DE CONTROL</p>
          <h1 className="mt-3 text-4xl font-black">Solicitudes de contacto</h1>
          <p className="mt-2 text-sm text-white/40">{userEmail}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total de contactos", value: contacts.length, icon: Users },
            { label: "Nuevos", value: newContacts, icon: MessageSquare },
            { label: "En conversación", value: inProgress, icon: Clock3 },
            {
              label: "Completados",
              value: contacts.filter((item) => item.status === "completado").length,
              icon: CheckCircle2,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-[#101020] p-6">
                <Icon size={22} className="text-[#19B5A4]" />
                <p className="mt-5 text-3xl font-black">{item.value}</p>
                <p className="mt-1 text-xs text-white/45">{item.label}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por nombre, correo o servicio..."
              className="w-full rounded-xl border border-white/10 bg-[#101020] py-4 pl-12 pr-4 text-sm outline-none focus:border-[#6F5DF4]"
            />
          </div>

          <button
            onClick={() => void loadContacts()}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm hover:border-[#19B5A4]"
          >
            <RefreshCw size={16} /> Actualizar
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-5 text-sm text-red-300">{error}</p>
        )}

        <div className="mt-7 space-y-4">
          {loading && (
            <p className="py-10 text-center text-sm text-white/45">
              Cargando solicitudes...
            </p>
          )}

          {!loading && filteredContacts.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-[#101020] p-12 text-center">
              <Users className="mx-auto text-white/30" size={35} />
              <p className="mt-4 font-bold">No hay solicitudes para mostrar</p>
              <p className="mt-2 text-sm text-white/40">
                Los nuevos contactos aparecerán aquí.
              </p>
            </div>
          )}

          {filteredContacts.map((contact) => (
            <article
              key={contact.id}
              className="rounded-2xl border border-white/10 bg-[#101020] p-6"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <h2 className="text-lg font-bold">{contact.full_name}</h2>
                  <p className="mt-1 text-sm text-[#B4E1AA]">{contact.email}</p>
                  <p className="mt-2 text-xs text-white/40">
                    {contact.company || "Sin empresa"} · {contact.whatsapp || "Sin WhatsApp"}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-white/45">Estado de solicitud</label>
                  <select
                    value={contact.status}
                    onChange={(event) =>
                      void updateStatus(
                        contact.id,
                        event.target.value as ContactRequest["status"]
                      )
                    }
                    className="rounded-xl border border-white/10 bg-[#090914] px-4 py-3 text-sm outline-none focus:border-[#6F5DF4]"
                  >
                    {statuses.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="text-xs font-bold text-[#19B5A4]">{contact.service}</p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-white/65">
                  {contact.message}
                </p>
                <p className="mt-5 text-xs text-white/30">
                  {new Date(contact.created_at).toLocaleString("es-PE")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
