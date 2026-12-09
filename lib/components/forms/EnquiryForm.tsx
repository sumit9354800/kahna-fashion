"use client";
/**
 * Generic enquiry form (Contact, Wholesale). No backend needed: on submit it
 * opens WhatsApp with the filled details. To also receive emails, POST `values`
 * to Formspree / an API route inside `onSubmit` (see README).
 */
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/whatsapp";
import { business } from "@/data/business";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export interface FieldDef {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
}

export function EnquiryForm({ fields, subject, submitLabel = "Send on WhatsApp" }: { fields: FieldDef[]; subject: string; submitLabel?: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    fields.forEach((f) => {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) errs[f.name] = `${f.label.replace(" *", "")} is required.`;
      else if (v && f.type === "tel" && !/^[6-9]\d{9}$/.test(v.replace(/\D/g, "").slice(-10))) errs[f.name] = "Enter a valid 10-digit mobile number.";
      else if (v && f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) errs[f.name] = "Enter a valid email.";
    });
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    const body = fields.map((f) => `${f.label.replace(" *", "")}: ${values[f.name] || "-"}`).join("\n");
    window.open(waLink(`Namaste ${business.name} 🙏\n*${subject}*\n\n${body}`), "_blank", "noopener");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="card p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-peacock" aria-hidden="true" />
        <p className="mt-3 font-heading text-xl text-maroon">Thank you!</p>
        <p className="mt-1 text-sm text-ink-soft">Your message is ready in WhatsApp – just press send. We usually reply within an hour during shop timings.</p>
        <button type="button" onClick={() => setSent(false)} className="btn-outline mt-4">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card grid gap-4 p-5 sm:grid-cols-2">
      {fields.map((f) => {
        const common = {
          id: `f-${f.name}`,
          name: f.name,
          value: values[f.name] ?? "",
          "aria-invalid": !!errors[f.name],
          "aria-describedby": errors[f.name] ? `f-${f.name}-err` : undefined,
          className: "input",
        };
        const onChange = (e: { target: { value: string } }) => setValues((v) => ({ ...v, [f.name]: e.target.value }));
        return (
          <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={common.id} className="label">{f.label}</label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={4} placeholder={f.placeholder} onChange={onChange} />
            ) : f.type === "select" ? (
              <select {...common} onChange={onChange}>
                <option value="">Select…</option>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} autoComplete={f.autoComplete} inputMode={f.type === "tel" ? "numeric" : undefined} onChange={onChange} />
            )}
            {errors[f.name] && <p id={`f-${f.name}-err`} className="mt-1 text-sm text-maroon">{errors[f.name]}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button type="submit" className="btn-whatsapp w-full sm:w-auto"><WhatsAppIcon /> {submitLabel}</button>
      </div>
    </form>
  );
}
