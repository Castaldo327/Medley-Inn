'use client';

// ════════════════════════════════════════════════════════════════════════════
// CONTACT FORM COMPONENT
// Multi-field form with client-side validation, loading state,
// and an inline success state after submission.
// ════════════════════════════════════════════════════════════════════════════

import { useState } from 'react';
import { Send, CheckCircle2, Loader2, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FormState {
  name:             string;
  email:            string;
  phone:            string;
  subject:          string;
  message:          string;
  preferredContact: 'email' | 'phone' | '';
}

interface FieldErrors {
  name?:    string;
  email?:   string;
  subject?: string;
  message?: string;
}

const INITIAL_STATE: FormState = {
  name:             '',
  email:            '',
  phone:            '',
  subject:          '',
  message:          '',
  preferredContact: '',
};

const SUBJECT_OPTIONS = [
  'General Enquiry',
  'Room Availability',
  'Special Occasion / Event',
  'Group Booking',
  'Accessibility Needs',
  'Other',
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactForm() {
  const [form,        setForm]        = useState<FormState>(INITIAL_STATE);
  const [errors,      setErrors]      = useState<FieldErrors>({});
  const [isLoading,   setIsLoading]   = useState(false);
  const [isSuccess,   setIsSuccess]   = useState(false);
  const [serverError, setServerError] = useState('');

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear field error on change
    if (errors[field as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function validate(): boolean {
    const newErrors: FieldErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject) {
      newErrors.subject = 'Please select a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      newErrors.message = 'Please write a message of at least 10 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          name:             form.name,
          email:            form.email,
          phone:            form.phone || undefined,
          subject:          form.subject,
          message:          form.message,
          preferredContact: form.preferredContact || undefined,
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setIsSuccess(true);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or call us directly.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  // ── Success state ─────────────────────────────────────────────────────────

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center text-center py-10 animate-fade-up">
        <div className="w-16 h-16 rounded-full bg-[rgba(122,140,110,0.15)] flex items-center justify-center mb-5">
          <CheckCircle2 size={32} className="text-[var(--color-sage)]" strokeWidth={1.5} />
        </div>
        <h3 className="font-display text-2xl text-[var(--color-bark)] mb-2">
          Message Sent
        </h3>
        <p className="font-serif text-[var(--color-stone)] leading-relaxed mb-6 max-w-sm">
          Thank you, {form.name.split(' ')[0]}. We&apos;ve received your message
          and will be in touch within 24 hours. Check your inbox for a copy.
        </p>
        <button
          type="button"
          onClick={() => { setIsSuccess(false); setForm(INITIAL_STATE); }}
          className="btn btn-secondary btn-sm"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">

      {/* Name + Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-name" className="label">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Jane Smith"
            autoComplete="name"
            className={cn('input', errors.name && 'input-error')}
            required
          />
          {errors.name && (
            <p className="font-sans text-xs text-red-600 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="label">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="jane@example.com"
            autoComplete="email"
            className={cn('input', errors.email && 'input-error')}
            required
          />
          {errors.email && (
            <p className="font-sans text-xs text-red-600 mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Phone + Preferred contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-phone" className="label">
            Phone
            <span className="font-sans text-xs text-[var(--color-stone)] normal-case tracking-normal ml-1">(optional)</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="(802) 555-0100"
            autoComplete="tel"
            className="input"
          />
        </div>

        <div>
          <label htmlFor="cf-preferred" className="label">
            Preferred Reply
          </label>
          <div className="flex gap-3 mt-2">
            {(['email', 'phone'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => update('preferredContact', form.preferredContact === type ? '' : type)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-lg border font-sans text-sm flex-1 justify-center transition-all duration-150',
                  form.preferredContact === type
                    ? 'border-[var(--color-sage)] bg-[rgba(122,140,110,0.1)] text-[var(--color-sage-dark)]'
                    : 'border-[var(--color-parchment-dark)] text-[var(--color-stone)] hover:border-[var(--color-stone-light)]'
                )}
                aria-pressed={form.preferredContact === type}
              >
                {type === 'email' ? <Mail size={14} /> : <Phone size={14} />}
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="cf-subject" className="label">
          Subject <span className="text-red-500">*</span>
        </label>
        <select
          id="cf-subject"
          value={form.subject}
          onChange={(e) => update('subject', e.target.value)}
          className={cn('input', errors.subject && 'input-error')}
          required
        >
          <option value="" disabled>Select a subject…</option>
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {errors.subject && (
          <p className="font-sans text-xs text-red-600 mt-1">{errors.subject}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="cf-message" className="label">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="cf-message"
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Tell us how we can help — dates you're considering, questions about the rooms, special occasions, or anything else on your mind…"
          rows={5}
          maxLength={2000}
          className={cn('input resize-none', errors.message && 'input-error')}
          required
        />
        <div className="flex items-center justify-between mt-1">
          {errors.message
            ? <p className="font-sans text-xs text-red-600">{errors.message}</p>
            : <span />
          }
          <p className="font-sans text-xs text-[var(--color-stone-light)]">
            {form.message.length}/2000
          </p>
        </div>
      </div>

      {/* Server error */}
      {serverError && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          <p className="font-sans text-sm text-red-700">{serverError}</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn btn-primary w-full justify-center"
      >
        {isLoading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send size={15} />
            Send Message
          </>
        )}
      </button>

      <p className="font-sans text-xs text-center text-[var(--color-stone)]">
        We respond to all enquiries within 24 hours.
      </p>
    </form>
  );
}