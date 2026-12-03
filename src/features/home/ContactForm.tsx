"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "../../app/actions/send-contact";
import type { HomeCopy } from "../../content/home";

const initial: ContactState = { status: "idle" };

/** Same wording as the server's zod messages, so the kit's inline check and the server agree. */
const CLIENT_ERRORS = {
  name: "Nome obrigatório",
  email: "E-mail inválido",
  message: "Mensagem muito curta (mínimo 10 caracteres)",
} as const;

/** The kit's booking-form shape (system.css .form/.field) on the existing Resend server action. */
export default function ContactForm({ copy }: { copy: HomeCopy["contact"]["form"] }) {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="form-sent">
        {copy.success}
      </p>
    );
  }

  const field = (name: "name" | "email" | "message", label: string, input: React.ReactNode) => (
    <div className={name === "message" ? "field field--full" : "field"}>
      <label htmlFor={`cf-${name}`}>{label}</label>
      {input}
      {/* Always rendered: system.js shows it (with this text) when the browser check fails; the server's reason replaces it. */}
      <p className="field__error" id={`cf-${name}-error`} role="alert" hidden={!state.fieldErrors?.[name]}>
        {state.fieldErrors?.[name] ?? CLIENT_ERRORS[name]}
      </p>
    </div>
  );

  const describedBy = (name: "name" | "email" | "message") => `cf-${name}-error`;

  return (
    <form action={action} className="form" noValidate data-fix="Corrija {n} campo(s) destacado(s).">
      <div hidden aria-hidden="true">
        <label>
          Website
          <input type="text" name="website_url_secondary" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      {field("name", copy.name, <input id="cf-name" name="name" type="text" required autoComplete="name" aria-invalid={Boolean(state.fieldErrors?.name)} aria-describedby={describedBy("name")} />)}
      {field("email", copy.email, <input id="cf-email" name="email" type="email" inputMode="email" required autoComplete="email" aria-invalid={Boolean(state.fieldErrors?.email)} aria-describedby={describedBy("email")} />)}
      {field("message", copy.message, <textarea id="cf-message" name="message" required minLength={10} rows={5} aria-invalid={Boolean(state.fieldErrors?.message)} aria-describedby={describedBy("message")} />)}
      {state.status === "error" && state.message && (
        <p role="alert" className="field__error">{state.message}</p>
      )}
      <div className="btn-row">
        <button type="submit" className="btn btn--primary" disabled={pending}>
          {pending ? copy.sending : copy.submit}
        </button>
      </div>
    </form>
  );
}
