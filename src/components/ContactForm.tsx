"use client";

import { useActionState, useRef } from "react";
import { sendContact, type ContactState } from "../app/actions/send-contact";
import Button from "./UI/Button";
import type { V2Locale } from "../i18n/v2";
import { UNAVAILABLE_MESSAGE } from "../app/actions/contact-messages";

const initial: ContactState = { status: "idle" };

const labels = {
  "pt-BR": { sent: "Mensagem enviada", thanks: "Obrigado pelo contato. Responderei em até 48 horas.", name: "Nome", email: "E-mail", message: "Mensagem", pending: "Enviando…", send: "Enviar mensagem", invalid: "Revise este campo.", error: "Erro ao enviar mensagem. Tente novamente ou use o e-mail diretamente.", unavailable: UNAVAILABLE_MESSAGE },
  "en-GB": { sent: "Message sent", thanks: "Thank you for getting in touch. I will reply within 48 hours.", name: "Name", email: "Email", message: "Message", pending: "Sending…", send: "Send message", invalid: "Check this field.", error: "Message could not be sent. Try again or use email directly.", unavailable: "The contact form is currently unavailable. Email amarovsjr81@gmail.com." },
  es: { sent: "Mensaje enviado", thanks: "Gracias por contactar. Responderé en un plazo de 48 horas.", name: "Nombre", email: "Correo electrónico", message: "Mensaje", pending: "Enviando…", send: "Enviar mensaje", invalid: "Revisa este campo.", error: "No se pudo enviar el mensaje. Inténtalo de nuevo o utiliza el correo directamente.", unavailable: "El formulario no está disponible. Escribe a amarovsjr81@gmail.com." },
} satisfies Record<V2Locale, Record<string, string>>;

const errorTranslations: Record<Exclude<V2Locale, "pt-BR">, Record<string, string>> = {
  "en-GB": {"Nome obrigatório":"Name is required","Nome muito longo":"Name is too long","E-mail inválido":"Invalid email","Mensagem muito curta (mínimo 10 caracteres)":"Message is too short (at least 10 characters)","Mensagem muito longa (máximo 2000 caracteres)":"Message is too long (maximum 2000 characters)"},
  es: {"Nome obrigatório":"El nombre es obligatorio","Nome muito longo":"El nombre es demasiado largo","E-mail inválido":"Correo electrónico no válido","Mensagem muito curta (mínimo 10 caracteres)":"Mensaje demasiado corto (mínimo 10 caracteres)","Mensagem muito longa (máximo 2000 caracteres)":"Mensaje demasiado largo (máximo 2000 caracteres)"},
};

export default function ContactForm({ locale = "pt-BR" }: { locale?: V2Locale }) {
  const copy = labels[locale];
  const fieldError = (value?: string) => !value ? undefined : locale === "pt-BR" ? value : errorTranslations[locale][value] ?? copy.invalid;
  const [state, action, isPending] = useActionState(sendContact, initial);
  const formRef = useRef<HTMLFormElement>(null);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col gap-3 rounded-sm border border-[var(--jr-border)] p-6"
      >
        <p className="jr-meta text-[var(--jr-accent)]">{copy.sent}</p>
        <p className="jr-body text-[var(--jr-muted)]">
          {copy.thanks}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={action} noValidate className="flex flex-col gap-5">
      {/* Honeypot — hidden from real users, bots fill it.
          Name uses a non-semantic string to avoid browser/password-manager auto-fill. */}
      <input
        type="text"
        name="website_url_secondary"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-name" className="jr-meta">
          {copy.name}
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          disabled={isPending}
          className="jr-input"
          aria-describedby={state.fieldErrors?.name ? "cf-name-error" : undefined}
        />
        {state.fieldErrors?.name && (
          <p id="cf-name-error" role="alert" className="text-xs text-red-500">
            {fieldError(state.fieldErrors.name)}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-email" className="jr-meta">
          {copy.email}
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          disabled={isPending}
          className="jr-input"
          aria-describedby={state.fieldErrors?.email ? "cf-email-error" : undefined}
        />
        {state.fieldErrors?.email && (
          <p id="cf-email-error" role="alert" className="text-xs text-red-500">
            {fieldError(state.fieldErrors.email)}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-message" className="jr-meta">
          {copy.message}
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          disabled={isPending}
          className="jr-input resize-y"
          aria-describedby={state.fieldErrors?.message ? "cf-message-error" : undefined}
        />
        {state.fieldErrors?.message && (
          <p id="cf-message-error" role="alert" className="text-xs text-red-500">
            {fieldError(state.fieldErrors.message)}
          </p>
        )}
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-500">
          {state.message === UNAVAILABLE_MESSAGE ? copy.unavailable : copy.error}
        </p>
      )}

      <Button type="submit" disabled={isPending} className="self-start">
        {isPending ? copy.pending : copy.send}
      </Button>
    </form>
  );
}
