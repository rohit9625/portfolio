"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  budgetRangeOptionsByCurrency,
  contactSchema,
  projectTypeOptions,
} from "@/lib/validation";
import {
  detectCurrencyFromBrowser,
  type InquiryCurrency,
} from "@/lib/locale";

interface ContactFormProps {
  initialCurrency?: InquiryCurrency;
  hasAuthoritativeGeo?: boolean;
}

const noopSubscribe = () => () => {};

type FieldName =
  | "name"
  | "email"
  | "company"
  | "projectType"
  | "budgetRange"
  | "message";

type FieldErrors = Partial<Record<FieldName, string>>;

interface SubmitState {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
}

const initialValues = {
  name: "",
  email: "",
  company: "",
  projectType: "" as string,
  budgetRange: "" as string,
  message: "",
  website: "", // honeypot
};

export function ContactForm({
  initialCurrency = "USD",
  hasAuthoritativeGeo = false,
}: ContactFormProps) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [announcement, setAnnouncement] = useState("");
  const [manualCurrency, setManualCurrency] = useState<InquiryCurrency | null>(
    null
  );
  const formRef = useRef<HTMLFormElement>(null);

  const detectedCurrency = useSyncExternalStore(
    noopSubscribe,
    () => (hasAuthoritativeGeo ? initialCurrency : detectCurrencyFromBrowser()),
    () => initialCurrency
  );

  const currency = manualCurrency ?? detectedCurrency;
  const activeBudgetOptions = budgetRangeOptionsByCurrency[currency];

  const handleCurrencyChange = (nextCurrency: InquiryCurrency) => {
    setManualCurrency(nextCurrency);
    const nextOptions = budgetRangeOptionsByCurrency[nextCurrency];
    if (values.budgetRange && !nextOptions.includes(values.budgetRange)) {
      setValues((prev) => ({ ...prev, budgetRange: "" }));
    }
  };

  const validateField = (name: FieldName, nextValues: typeof initialValues) => {
    const parsed = contactSchema.safeParse(nextValues);
    if (parsed.success) {
      return undefined;
    }
    const issue = parsed.error.issues.find((item) => item.path[0] === name);
    return issue?.message;
  };

  const handleChange = (
    name: FieldName | "website",
    value: string
  ) => {
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (name !== "website" && errors[name]) {
      const nextError = validateField(name, nextValues);
      if (!nextError) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    }
  };

  const handleBlur = (name: FieldName) => {
    if (!values[name] && !touched[name]) {
      return;
    }
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, values);
    setErrors((prev) => {
      const copy = { ...prev };
      if (fieldError) {
        copy[name] = fieldError;
      } else {
        delete copy[name];
      }
      return copy;
    });
    if (fieldError) {
      setAnnouncement(`${fieldError}`);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnnouncement("");

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      const nextTouched: Partial<Record<FieldName, boolean>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key !== "website") {
          const field = key as FieldName;
          nextTouched[field] = true;
          if (!nextErrors[field]) {
            nextErrors[field] = issue.message;
          }
        }
      }
      setTouched((prev) => ({ ...prev, ...nextTouched }));
      setErrors(nextErrors);
      setSubmitState({
        status: "error",
        message: "Please review the highlighted fields before sending.",
      });

      const firstInvalidKey = Object.keys(nextErrors)[0];
      if (firstInvalidKey && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `[name="${firstInvalidKey}"]`
        );
        el?.focus();
      }
      return;
    }

    setErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; fieldErrors?: FieldErrors }
        | null;

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        const errorMessage =
          result?.message ||
          "Something went wrong while sending your message. Please try again.";
        setSubmitState({ status: "error", message: errorMessage });
        setAnnouncement(errorMessage);
        return;
      }

      setValues(initialValues);
      setTouched({});
      setSubmitState({
        status: "success",
        message:
          result.message ||
          "Thank you for reaching out. Your message has been sent.",
      });
      setAnnouncement("Your message has been sent successfully.");
    } catch {
      const fallback =
        "Network error while sending your message. Please check your connection and try again.";
      setSubmitState({ status: "error", message: fallback });
      setAnnouncement(fallback);
    }
  };

  if (submitState.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-border-strong bg-surface-elevated p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-[#067647]"
          />
          <div>
            <h2 className="text-lg font-medium tracking-[-0.015em] text-foreground">
              Message received
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted">
              {submitState.message}
            </p>
            <button
              type="button"
              onClick={() => setSubmitState({ status: "idle" })}
              className="mt-5 inline-flex h-10 items-center border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action="/api/contact"
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-heading"
      className="space-y-6"
    >
      <div className="visually-hidden" aria-live="polite">
        {announcement}
      </div>

      {/* Honeypot field — visually hidden and excluded from tab order & assistive tech */}
      <div aria-hidden="true" className="visually-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Name <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            enterKeyHint="next"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="field-input"
            placeholder="Your full name"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 flex items-start gap-1.5 text-sm text-[#B42318]"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Email <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="field-input"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 flex items-start gap-1.5 text-sm text-[#B42318]"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Company <span className="font-normal text-subtle">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            maxLength={120}
            autoComplete="organization"
            enterKeyHint="next"
            value={values.company}
            onChange={(e) => handleChange("company", e.target.value)}
            onBlur={() => handleBlur("company")}
            aria-invalid={errors.company ? "true" : "false"}
            className="field-input"
            placeholder="Team, startup, or agency"
          />
        </div>

        <div>
          <label
            htmlFor="contact-project-type"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Project type <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            required
            value={values.projectType}
            onChange={(e) => handleChange("projectType", e.target.value)}
            onBlur={() => handleBlur("projectType")}
            aria-invalid={errors.projectType ? "true" : "false"}
            aria-describedby={
              errors.projectType ? "contact-project-type-error" : undefined
            }
            className="field-input"
          >
            <option value="">Select an option</option>
            {projectTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p
              id="contact-project-type-error"
              className="mt-1.5 flex items-start gap-1.5 text-sm text-[#B42318]"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{errors.projectType}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 sm:max-w-sm">
          <label
            htmlFor="contact-budget"
            className="text-sm font-medium text-foreground"
          >
            Budget range <span className="font-normal text-subtle">(optional)</span>
          </label>
          <div
            role="group"
            aria-label="Budget currency"
            className="inline-flex border border-border-strong bg-surface-elevated p-0.5 font-mono text-[11px]"
          >
            {(["INR", "USD"] as const).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCurrencyChange(code)}
                  className={`px-2 py-0.5 transition-colors ${
                    active
                      ? "bg-foreground font-medium text-background"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>
        <select
          id="contact-budget"
          name="budgetRange"
          value={values.budgetRange}
          onChange={(e) => handleChange("budgetRange", e.target.value)}
          aria-invalid="false"
          className="field-input sm:max-w-sm"
        >
          <option value="">
            Select a range in {currency} (optional)
          </option>
          {activeBudgetOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1 block text-sm font-medium text-foreground"
        >
          Message <span aria-hidden="true" className="text-accent">*</span>
        </label>
        <p id="contact-message-hint" className="mb-2 text-xs text-subtle">
          Share the product context, platform (Android, React Native, backend),
          timeline, or engineering role. Minimum 20 characters.
        </p>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          minLength={20}
          maxLength={3000}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={
            errors.message
              ? "contact-message-hint contact-message-error"
              : "contact-message-hint"
          }
          className="field-input resize-y py-3"
          placeholder="Tell me about what you are building or improving..."
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 flex items-start gap-1.5 text-sm text-[#B42318]"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {submitState.status === "error" && submitState.message && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-[#F2B8B5] bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0"
          />
          <span>{submitState.message}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="group inline-flex h-12 items-center justify-center gap-2 bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              <span>Sending message…</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
