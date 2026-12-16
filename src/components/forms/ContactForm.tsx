
"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const services = [
  "Publicidad y comerciales",
  "Cine y cortometrajes",
  "Videos institucionales",
  "Videoclips y animación",
  "Otro proyecto",
];

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const form = event.currentTarget;
    const data = new FormData(form);

    const request = {
      full_name: String(data.get("full_name") ?? "").trim(),
      company: String(data.get("company") ?? "").trim() || null,
      email: String(data.get("email") ?? "").trim(),
      whatsapp: String(data.get("whatsapp") ?? "").trim() || null,
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    };

    try {
      const supabase = createClient();

      const { error: databaseError } = await supabase
        .from("contact_requests")
        .insert(request);

      if (databaseError) {
        throw databaseError;
      }

      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error("Error al registrar contacto:", err);
      setError(
        "No pudimos enviar tu solicitud. Inténtalo nuevamente en unos momentos."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-[#090914] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#6F5DF4]";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="mb-2 block text-xs text-white/65">
            Nombre completo *
          </label>
          <input
            id="full_name"
            name="full_name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Tu nombre"
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="company" className="mb-2 block text-xs text-white/65">
            Empresa (opcional)
          </label>
          <input
            id="company"
            name="company"
            maxLength={150}
            placeholder="Nombre de tu empresa"
            className={inputStyle}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-xs text-white/65">
            Correo electrónico *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={255}
            placeholder="correo@ejemplo.com"
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="mb-2 block text-xs text-white/65">
            WhatsApp (opcional)
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            maxLength={30}
            placeholder="Tu número de contacto"
            className={inputStyle}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block text-xs text-white/65">
          ¿Qué tipo de proyecto necesitas? *
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className={inputStyle}
        >
          <option value="" disabled>
            Selecciona un servicio
          </option>
          {services.map((service) => (
            <option key={service} value={service} className="bg-[#101020]">
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs text-white/65">
          Cuéntanos sobre tu proyecto *
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          placeholder="Describe brevemente tu idea, qué necesitas y qué tienes en mente..."
          className={`${inputStyle} resize-y`}
        />
      </div>

      <p className="text-xs leading-6 text-white/40">
        Al enviar este formulario autorizas a MARIN STUDIOS a utilizar tus
        datos únicamente para responder a tu solicitud de contacto.
      </p>

      {success && (
        <div role="status" className="flex items-center gap-3 rounded-xl border border-[#19B5A4]/30 bg-[#19B5A4]/10 p-4 text-sm text-[#B4E1AA]">
          <CheckCircle2 size={20} />
          ¡Solicitud recibida! Nos pondremos en contacto contigo.
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-3 rounded-full bg-[#CDF920] px-7 py-4 text-sm font-black text-[#101020] transition hover:scale-[1.01] hover:bg-[#B4E1AA] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <LoaderCircle size={18} className="animate-spin" />
            Enviando solicitud...
          </>
        ) : (
          <>
            Enviar solicitud <ArrowUpRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}
