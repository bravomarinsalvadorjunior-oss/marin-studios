
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function UpdatePasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setMessage("El enlace ha caducado. Solicita uno nuevo.");
        return;
      }

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setMessage("¡Contraseña actualizada correctamente!");

      await supabase.auth.signOut();

      setTimeout(() => router.push("/admin"), 2000);
    } catch {
      setMessage("No se pudo actualizar la contraseña. Solicita un nuevo enlace.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090914] px-5 text-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-3xl border border-white/10 bg-[#101020] p-8"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6F5DF4] text-2xl font-black">
          M
        </div>

        <p className="text-xs tracking-[0.3em] text-[#19B5A4]">
          MARIN STUDIOS
        </p>

        <h1 className="text-3xl font-black">Nueva contraseña</h1>

        <p className="text-sm leading-6 text-white/45">
          Establece una nueva contraseña para acceder a tu panel administrativo.
        </p>

        <input
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Nueva contraseña"
          className="w-full rounded-xl border border-white/10 bg-[#090914] px-4 py-4 outline-none focus:border-[#6F5DF4]"
        />

        <input
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirmar contraseña"
          className="w-full rounded-xl border border-white/10 bg-[#090914] px-4 py-4 outline-none focus:border-[#6F5DF4]"
        />

        {message && (
          <p role="status" className="text-sm text-[#B4E1AA]">
            {message}
          </p>
        )}

        <button
          disabled={loading}
          className="w-full rounded-full bg-[#CDF920] px-6 py-4 font-bold text-[#101020] disabled:opacity-50"
        >
          {loading ? "Actualizando..." : "Guardar nueva contraseña"}
        </button>
      </form>
    </main>
  );
}
