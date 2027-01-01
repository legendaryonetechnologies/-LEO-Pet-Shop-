import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { catalogItems, groomingServices } from '../data/catalog';

interface AppointmentSectionProps {
  shortlistIds: string[];
  selectedServiceId: string;
  onSelectedServiceChange: (id: string) => void;
  onRemoveShortlistItem: (id: string) => void;
  onClearShortlist: () => void;
}

type ContactMethod = 'email' | 'phone';
type EnquiryFocus = 'grooming' | 'supplies' | 'both';
type PetChoice = 'Dog' | 'Cat' | 'Puppy / Kitten' | 'Other small pet';

interface EnquiryPreview {
  name: string;
  contactMethod: ContactMethod;
  contactValue: string;
  petType: PetChoice;
  enquiryFocus: EnquiryFocus;
  serviceName: string;
  preferredWindow: string;
  notes: string;
  shortlistedNames: string[];
}

export function AppointmentSection({
  shortlistIds,
  selectedServiceId,
  onSelectedServiceChange,
  onRemoveShortlistItem,
  onClearShortlist,
}: AppointmentSectionProps) {
  const [name, setName] = useState('');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('email');
  const [contactValue, setContactValue] = useState('');
  const [petType, setPetType] = useState<PetChoice>('Dog');
  const [enquiryFocus, setEnquiryFocus] = useState<EnquiryFocus>('grooming');
  const [preferredWindow, setPreferredWindow] = useState('Weekend morning (10 AM – 1 PM)');
  const [notes, setNotes] = useState('');
  const [preview, setPreview] = useState<EnquiryPreview | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const shortlistedItems = catalogItems.filter((item) =>
    shortlistIds.includes(item.id)
  );

  const selectedService =
    groomingServices.find((s) => s.id === selectedServiceId) ?? groomingServices[0];

  // If a user clicks "Request this service" in Grooming, ensure focus includes grooming
  useEffect(() => {
    if (selectedServiceId && enquiryFocus === 'supplies') {
      setEnquiryFocus('both');
    }
  }, [selectedServiceId, enquiryFocus]);

  // Keep aria-invalid synced cleanly with native :user-invalid state
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncAria = (el: EventTarget | null) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) {
        return;
      }
      const isInvalid =
        el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback');
      el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
      linkError(el, isInvalid);
    };

    const onBlur = (e: Event) => syncAria(e.target);
    const onInput = (e: Event) => {
      if (e.target instanceof HTMLElement && e.target.hasAttribute('aria-invalid')) {
        syncAria(e.target);
      }
    };
    const onInvalid = (e: Event) => {
      if (e.target instanceof HTMLElement) {
        e.target.classList.add('user-invalid-fallback');
        syncAria(e.target);
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    const summary: EnquiryPreview = {
      name: name.trim(),
      contactMethod,
      contactValue: contactValue.trim(),
      petType,
      enquiryFocus,
      serviceName:
        enquiryFocus === 'supplies' ? 'Not requested' : selectedService.name,
      preferredWindow:
        enquiryFocus === 'supplies' ? 'Flexible / shop enquiry' : preferredWindow,
      notes: notes.trim() || 'None added',
      shortlistedNames: shortlistedItems.map((i) => i.name),
    };
    setPreview(summary);
    setCopied(false);

    requestAnimationFrame(() => {
      previewRef.current?.focus();
    });
  };

  const buildPlainTextSummary = (data: EnquiryPreview) =>
    [
      'LEO Pet Shop — Local Demo Enquiry Preview',
      '(Demo only — no enquiry has been sent.)',
      '',
      `Name / Alias: ${data.name}`,
      `Preferred Contact (${data.contactMethod}): ${data.contactValue}`,
      `Pet Type: ${data.petType}`,
      `Enquiry Focus: ${
        data.enquiryFocus === 'both'
          ? 'Supplies & Grooming'
          : data.enquiryFocus === 'grooming'
            ? 'Grooming Appointment'
            : 'Pet Supplies Enquiry'
      }`,
      `Requested Grooming Service: ${data.serviceName}`,
      `Preferred Window: ${data.preferredWindow}`,
      `Shortlisted Supplies: ${
        data.shortlistedNames.length > 0
          ? data.shortlistedNames.join(', ')
          : 'None shortlisted'
      }`,
      `Notes: ${data.notes}`,
    ].join('\n');

  const handleCopySummary = async () => {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(buildPlainTextSummary(preview));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAll = () => {
    setName('');
    setContactMethod('email');
    setContactValue('');
    setPetType('Dog');
    setEnquiryFocus('grooming');
    setPreferredWindow('Weekend morning (10 AM – 1 PM)');
    setNotes('');
    setPreview(null);
    setCopied(false);
    formRef.current
      ?.querySelectorAll('.user-invalid-fallback')
      .forEach((el) => el.classList.remove('user-invalid-fallback'));
  };

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-deep">
            05 · Appointment &amp; enquiry request
          </p>
          <h2
            id="appointment-heading"
            className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl"
          >
            Preview a grooming or supplies enquiry locally
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Enter only minimal non-sensitive details below to generate a ready-to-copy
            enquiry summary. Nothing is submitted over the internet.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left column: Local Shortlist & Demo Channel Status */}
          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-pine/10 bg-peach-tint/70 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookmarkCheck className="h-5 w-5 text-pine" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-pine">
                    Your local shortlist
                  </h3>
                </div>
                {shortlistedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearShortlist}
                    className="text-xs font-semibold text-peach-deep underline underline-offset-4 hover:text-pine"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-xs text-muted">
                Saved in this page only for enquiry context — not a shopping cart or
                purchase reservation.
              </p>

              {shortlistedItems.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-dashed border-pine/20 bg-white/80 p-5 text-center">
                  <p className="text-sm font-medium text-ink">
                    No items shortlisted yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Use the Shortlist button on any supply card above to attach items
                    here.
                  </p>
                  <a
                    href="#shop"
                    className="mt-3 inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-pine ring-1 ring-pine/20 hover:bg-peach-soft"
                  >
                    Browse supplies
                  </a>
                </div>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {shortlistedItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3 ring-1 ring-pine/10"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-muted">
                          {item.categoryLabel} · {item.illustrativePriceInr} (demo)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveShortlistItem(item.id)}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-peach-soft hover:text-pine"
                        aria-label={`Remove ${item.name} from shortlist`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Disabled contact channels notice */}
            <div className="rounded-3xl border border-pine/10 bg-sky-soft/60 p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-pine">
                Direct contact channels (disabled in demo)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Click-to-call, email, and WhatsApp links stay intentionally disabled
                until a real business owner configures verified details.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-pine/15 bg-white/70 px-3.5 py-2 text-xs font-medium text-muted opacity-75"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call (Unconfigured)</span>
                </button>
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-pine/15 bg-white/70 px-3.5 py-2 text-xs font-medium text-muted opacity-75"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email (Unconfigured)</span>
                </button>
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-pine/15 bg-white/70 px-3.5 py-2 text-xs font-medium text-muted opacity-75"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp (Demo)</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Right column: Enquiry Form & Local Preview */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-pine/10 bg-white p-5 shadow-sm sm:p-7">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name / Alias */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-ink"
                    >
                      Your name or alias <span className="text-peach-deep">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Karthik or Demo Visitor"
                      data-error="enquiry-name-error"
                      className="leo-field-input mt-1.5 w-full rounded-xl border border-pine/20 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/65"
                    />
                    <div id="enquiry-name-error" className="leo-error-msg">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Please enter at least 2 characters for your name or alias.</span>
                    </div>
                  </div>

                  {/* Pet type */}
                  <div>
                    <label
                      htmlFor="enquiry-pet"
                      className="block text-sm font-semibold text-ink"
                    >
                      Pet type
                    </label>
                    <select
                      id="enquiry-pet"
                      name="petType"
                      value={petType}
                      onChange={(e) => setPetType(e.target.value as PetChoice)}
                      className="leo-field-input mt-1.5 w-full rounded-xl border border-pine/20 bg-cream px-3.5 py-2.5 text-sm text-ink"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Puppy / Kitten">Puppy / Kitten</option>
                      <option value="Other small pet">Other small pet</option>
                    </select>
                  </div>
                </div>

                {/* Preferred contact method + placeholder field */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <span className="block text-sm font-semibold text-ink">
                      Preferred contact method
                    </span>
                    <div className="mt-1.5 flex gap-2" role="radiogroup" aria-label="Preferred contact method">
                      {(['email', 'phone'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          role="radio"
                          aria-checked={contactMethod === method}
                          onClick={() => {
                            setContactMethod(method);
                            setContactValue('');
                          }}
                          className={`flex-1 rounded-xl border px-3 py-2.5 text-xs font-semibold capitalize transition-colors ${
                            contactMethod === method
                              ? 'border-pine bg-pine text-white'
                              : 'border-pine/20 bg-cream text-ink hover:bg-peach-soft'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-contact"
                      className="block text-sm font-semibold text-ink"
                    >
                      {contactMethod === 'email'
                        ? 'Placeholder email'
                        : 'Placeholder phone number'}{' '}
                      <span className="text-peach-deep">*</span>
                    </label>
                    <input
                      id="enquiry-contact"
                      name="contact"
                      type={contactMethod === 'email' ? 'email' : 'tel'}
                      required
                      pattern={
                        contactMethod === 'phone'
                          ? '[0-9+\\-\\s]{8,15}'
                          : undefined
                      }
                      value={contactValue}
                      onChange={(e) => setContactValue(e.target.value)}
                      placeholder={
                        contactMethod === 'email'
                          ? 'demo@example.com'
                          : '+91 00000 00000'
                      }
                      data-error="enquiry-contact-error"
                      className="leo-field-input mt-1.5 w-full rounded-xl border border-pine/20 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/65"
                    />
                    <div id="enquiry-contact-error" className="leo-error-msg">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {contactMethod === 'email'
                          ? 'Enter a valid email format such as demo@example.com.'
                          : 'Enter 8–15 digits or a placeholder phone format.'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Enquiry Focus */}
                <div>
                  <label
                    htmlFor="enquiry-focus"
                    className="block text-sm font-semibold text-ink"
                  >
                    What would you like to enquire about?
                  </label>
                  <select
                    id="enquiry-focus"
                    name="focus"
                    value={enquiryFocus}
                    onChange={(e) => setEnquiryFocus(e.target.value as EnquiryFocus)}
                    className="leo-field-input mt-1.5 w-full rounded-xl border border-pine/20 bg-cream px-3.5 py-2.5 text-sm text-ink"
                  >
                    <option value="grooming">Grooming appointment enquiry</option>
                    <option value="supplies">Shortlisted pet supplies enquiry</option>
                    <option value="both">Both grooming &amp; pet supplies</option>
                  </select>
                </div>

                {/* Conditional grooming service + slot window */}
                {enquiryFocus !== 'supplies' && (
                  <div className="grid gap-5 rounded-2xl bg-pine-wash/55 p-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-sm font-semibold text-ink"
                      >
                        Requested grooming service
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={selectedServiceId}
                        onChange={(e) => onSelectedServiceChange(e.target.value)}
                        className="leo-field-input mt-1.5 w-full rounded-xl border border-pine/20 bg-white px-3.5 py-2.5 text-sm text-ink"
                      >
                        {groomingServices.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc.name} ({svc.illustrativeFeeInr} demo)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-window"
                        className="block text-sm font-semibold text-ink"
                      >
                        Preferred time window (demo)
                      </label>
                      <select
                        id="enquiry-window"
                        name="window"
                        value={preferredWindow}
                        onChange={(e) => setPreferredWindow(e.target.value)}
                        className="leo-field-input mt-1.5 w-full rounded-xl border border-pine/20 bg-white px-3.5 py-2.5 text-sm text-ink"
                      >
                        <option value="Weekday morning (10 AM – 1 PM)">
                          Weekday morning (10 AM – 1 PM)
                        </option>
                        <option value="Weekday afternoon (2 PM – 6 PM)">
                          Weekday afternoon (2 PM – 6 PM)
                        </option>
                        <option value="Weekend morning (10 AM – 1 PM)">
                          Weekend morning (10 AM – 1 PM)
                        </option>
                        <option value="Weekend afternoon (2 PM – 6 PM)">
                          Weekend afternoon (2 PM – 6 PM)
                        </option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-sm font-semibold text-ink"
                  >
                    Optional notes (no health or confidential records)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Preferred brush firmness, coat length note, or questions about demo categories..."
                    className="leo-field-input mt-1.5 w-full rounded-xl border border-pine/20 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/65"
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pine-deep"
                  >
                    Preview enquiry summary
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-1.5 rounded-full border border-pine/20 bg-white px-5 py-3 text-sm font-semibold text-pine hover:bg-peach-soft"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Reset form</span>
                  </button>
                </div>

                <p className="text-xs text-muted">
                  Local-only privacy note: this demo makes zero network calls and never
                  stores or transmits your entries.
                </p>
              </form>

              {/* Local Preview Summary */}
              {preview && (
                <div
                  ref={previewRef}
                  tabIndex={-1}
                  aria-live="polite"
                  className="mt-6 rounded-2xl border-2 border-pine/30 bg-pine-wash/70 p-5 focus:outline-none"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-pine"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold text-pine">
                          Demo only — no enquiry has been sent.
                        </p>
                        <p className="text-xs text-muted">
                          Review, copy, or reset this local preview summary below.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-pine ring-1 ring-pine/20 hover:bg-peach-soft"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copied!' : 'Copy summary'}</span>
                    </button>
                  </div>

                  <dl className="mt-4 grid gap-2.5 text-xs sm:grid-cols-2 sm:text-[13px]">
                    <div className="rounded-xl bg-white/85 px-3 py-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        Name / Alias
                      </dt>
                      <dd className="font-semibold text-ink">{preview.name}</dd>
                    </div>
                    <div className="rounded-xl bg-white/85 px-3 py-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        Placeholder Contact ({preview.contactMethod})
                      </dt>
                      <dd className="font-semibold text-ink">{preview.contactValue}</dd>
                    </div>
                    <div className="rounded-xl bg-white/85 px-3 py-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        Pet &amp; Focus
                      </dt>
                      <dd className="font-semibold text-ink">
                        {preview.petType} · {preview.serviceName}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/85 px-3 py-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        Preferred Window
                      </dt>
                      <dd className="font-semibold text-ink">
                        {preview.preferredWindow}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/85 px-3 py-2 sm:col-span-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        Shortlisted Items
                      </dt>
                      <dd className="font-semibold text-ink">
                        {preview.shortlistedNames.length > 0
                          ? preview.shortlistedNames.join(', ')
                          : 'None selected'}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/85 px-3 py-2 sm:col-span-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        Notes
                      </dt>
                      <dd className="text-ink">{preview.notes}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
