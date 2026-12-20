"use client";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Phone } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import { programs } from "@/data/content";
import { gym } from "@/data/gym";
import { validateTrial, type TrialErrors, type TrialValues } from "@/lib/validation";
import { useTrialSelection } from "@/components/TrialSelection";

const inputCls = "min-h-11 w-full border border-line bg-iron px-4 py-3 text-white placeholder:text-muted transition-colors focus:border-accent focus:outline-none";
const labelCls = "mb-2 block text-sm font-semibold tracking-wider text-white uppercase";
const errorCls = "mt-2 text-sm text-red-400";

export default function TrialForm() {
  const { program, setProgram, plan } = useTrialSelection();
  const [values, setValues] = useState<Omit<TrialValues, "program">>({ name: "", email: "", phone: "", date: "", experience: "", message: "" });
  const [errors, setErrors] = useState<TrialErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateTrial({ ...values, program });
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const reset = () => {
    setValues({ name: "", email: "", phone: "", date: "", experience: "", message: "" });
    setProgram("");
    setErrors({});
    setSubmitted(false);
  };

  const fieldError = (key: keyof TrialValues) =>
    errors[key] ? <p id={`trial-${key}-error`} className={errorCls}>{errors[key]}</p> : null;
  const aria = (key: keyof TrialValues) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `trial-${key}-error` : undefined,
  });

  return (
    <section id="trial" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Free Trial" title="Your First Session Is On Us" description="Tell us where you are starting from. A coach will walk you through the floor, check your movement and build your first session — no pressure to join." />
          <ul className="mt-8 space-y-3 text-muted">
            <li className="flex gap-2.5"><CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />Full gym tour and equipment orientation</li>
            <li className="flex gap-2.5"><CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />Coached starter workout at your level</li>
            <li className="flex gap-2.5"><CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-light" />Honest membership guidance, zero pressure</li>
          </ul>
          <a href={gym.phoneHref} className="mt-8 inline-flex min-h-11 items-center gap-2 border border-white/40 px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:border-accent hover:text-accent-light">
            <Phone size={16} aria-hidden="true" /> Call {gym.phone}
          </a>
        </div>

        <div className="border border-line bg-card p-6 sm:p-8">
          {submitted ? (
            <div role="status" className="flex h-full flex-col items-start justify-center">
              <CheckCircle2 size={44} aria-hidden="true" className="text-accent-light" />
              <h3 className="mt-5 font-display text-3xl tracking-wide text-white">Request Received — Demo Only</h3>
              <p className="mt-3 leading-relaxed text-muted">
                Thanks, {values.name.trim().split(" ")[0]}. This is a demonstration form: <strong className="text-white">nothing was sent and your trial is not booked.</strong>{" "}
                {plan ? <>You selected the <strong className="text-white">{plan}</strong> plan interest. </> : null}
                To book a real trial, call us and we will confirm your session.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={gym.phoneHref} className="inline-flex min-h-11 items-center gap-2 bg-accent px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent-dark">
                  <Phone size={16} aria-hidden="true" /> Call to Book
                </a>
                <button type="button" onClick={reset} className="inline-flex min-h-11 items-center border border-white/40 px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:border-accent hover:text-accent-light">
                  Send Another Request
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate>
              {plan && (
                <p className="mb-6 border border-accent/50 bg-accent/10 px-4 py-3 text-sm text-white">
                  Membership interest: <strong>{plan}</strong> plan — mention it when we confirm your trial.
                </p>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="trial-name" className={labelCls}>Full Name *</label>
                  <input id="trial-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} placeholder="Your name" className={inputCls} {...aria("name")} />
                  {fieldError("name")}
                </div>
                <div>
                  <label htmlFor="trial-email" className={labelCls}>Email *</label>
                  <input id="trial-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} placeholder="you@example.com" className={inputCls} {...aria("email")} />
                  {fieldError("email")}
                </div>
                <div>
                  <label htmlFor="trial-phone" className={labelCls}>Phone *</label>
                  <input id="trial-phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} placeholder="+92 3xx xxxxxxx" className={inputCls} {...aria("phone")} />
                  {fieldError("phone")}
                </div>
                <div>
                  <label htmlFor="trial-program" className={labelCls}>Preferred Program *</label>
                  <select id="trial-program" name="program" value={program} onChange={(e) => { setProgram(e.target.value); setErrors((err) => ({ ...err, program: undefined })); }} className={inputCls} {...aria("program")}>
                    <option value="">Choose a program</option>
                    {programs.map((p) => <option key={p.id} value={p.title}>{p.title}</option>)}
                  </select>
                  {fieldError("program")}
                </div>
                <div>
                  <label htmlFor="trial-date" className={labelCls}>Preferred Visit Date *</label>
                  <input id="trial-date" name="date" type="date" value={values.date} onChange={set("date")} className={`${inputCls} [color-scheme:dark]`} {...aria("date")} />
                  {fieldError("date")}
                </div>
                <div>
                  <label htmlFor="trial-experience" className={labelCls}>Fitness Experience *</label>
                  <select id="trial-experience" name="experience" value={values.experience} onChange={set("experience")} className={inputCls} {...aria("experience")}>
                    <option value="">Select experience</option>
                    <option value="complete-beginner">Complete beginner</option>
                    <option value="some-experience">Some experience</option>
                    <option value="regular">Training regularly</option>
                    <option value="advanced">Advanced athlete</option>
                  </select>
                  {fieldError("experience")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="trial-message" className={labelCls}>Message</label>
                  <textarea id="trial-message" name="message" rows={4} value={values.message} onChange={set("message")} placeholder="Goals, injuries, questions — anything we should know" className={`${inputCls} resize-y`} />
                </div>
              </div>
              <button type="submit" className="mt-7 inline-flex min-h-11 w-full items-center justify-center bg-accent px-7 py-3.5 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent-dark sm:w-auto">
                Request Free Trial
              </button>
              <p className="mt-4 text-xs leading-relaxed text-muted">Demonstration form — submitting does not send your details or book a trial. Call us to book for real.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
