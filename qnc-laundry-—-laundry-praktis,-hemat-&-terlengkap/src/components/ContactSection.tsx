import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CONTACT_IMAGE, CONTACT_TOPICS } from '../data/laundryData';
import type { ContactFormValues } from '../types/laundry';
import { validateContactForm } from '../utils/laundryLogic';
import { SplitTextHeading } from './SplitTextHeading';

interface ContactSectionProps {
  preselectedTopic?: string;
}

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  whatsapp: '',
  topic: CONTACT_TOPICS[0],
  message: '',
};

export function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    topic: string;
  } | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setValues((prev) => ({ ...prev, topic: preselectedTopic }));
    }
  }, [preselectedTopic]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRecord({
        name: values.fullName.trim(),
        topic: values.topic,
      });
      setValues(INITIAL_VALUES);
    }, 350);
  };

  return (
    <section id="kontak" className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Portrait Composition (matches reference smiling representative + organic pastel shapes) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-end justify-center pt-6"
          >
            {/* Organic soft gradient shapes behind portrait */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-4 right-4 h-72 sm:h-80 rounded-t-[48px] bg-gradient-to-tr from-[#E0E7FF] via-[#FCE7F3] to-[#DBEAFE] opacity-85"
            />
            <div
              aria-hidden="true"
              className="absolute top-12 right-8 w-24 h-24 rounded-full bg-[#C4B5FD]/35 blur-xl"
            />

            {/* Dashed curved pink accent arrow matching reference */}
            <svg
              aria-hidden="true"
              width="76"
              height="92"
              viewBox="0 0 76 92"
              fill="none"
              className="hidden sm:block absolute top-14 left-6 text-pink-500 z-10"
            >
              <path
                d="M12 8C2 32 10 64 46 68C58 70 66 64 68 56"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="5 5"
              />
              <path
                d="M61 62L69 54L73 65"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="relative z-10 w-72 sm:w-80 rounded-3xl overflow-hidden">
              {!imgError ? (
                <img
                  src={CONTACT_IMAGE}
                  alt="Tim Customer Service QnC Laundry siap membantu Anda"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-[360px] object-cover object-top mix-blend-multiply"
                />
              ) : (
                <div className="w-full h-[360px] bg-green-50 flex flex-col items-center justify-center text-[#12C200] p-6 text-center">
                  <i className="ri-customer-service-2-line text-5xl mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-slate-800">
                    Tim CS QnC Laundry
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SplitTextHeading
              as="h2"
              text="Butuh informasi detail? Hubungi Kami~"
              className="font-display font-bold text-2xl sm:text-3xl lg:text-[34px] leading-tight tracking-tight text-[#18181B] text-balance"
            />
            <p className="mt-2.5 text-sm sm:text-base text-slate-500">
              Isi formulir berikut, tim kami akan menghubungi anda secepatnya
            </p>

            {submittedRecord ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 rounded-xl border border-green-200 bg-green-50/70 p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#12C200] text-white flex items-center justify-center shrink-0">
                    <i className="ri-check-line text-xl" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900">
                      Pesan Terkirim, {submittedRecord.name}!
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Terima kasih telah menghubungi QnC Laundry terkait{' '}
                      <span className="font-semibold text-slate-800">
                        {submittedRecord.topic}
                      </span>
                      . Tim kami akan membalas dalam 15 menit pada jam operasional.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0FA800] hover:underline cursor-pointer"
                    >
                      <i className="ri-send-plane-line" aria-hidden="true" />
                      <span>Kirim pesan lainnya</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, fullName: e.target.value }));
                      if (errors.fullName) setErrors((er) => ({ ...er, fullName: undefined }));
                    }}
                    placeholder="Tulis nama anda"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] transition-colors ${
                      errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-slate-200 bg-white'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                      }}
                      placeholder="nama@email.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] transition-colors ${
                        errors.email ? 'border-red-500 bg-red-50/40' : 'border-slate-200 bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="contact-whatsapp"
                      name="whatsapp"
                      type="tel"
                      value={values.whatsapp}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, whatsapp: e.target.value }));
                        if (errors.whatsapp) setErrors((er) => ({ ...er, whatsapp: undefined }));
                      }}
                      placeholder="0812xxxxxxxx"
                      aria-invalid={Boolean(errors.whatsapp)}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] transition-colors ${
                        errors.whatsapp ? 'border-red-500 bg-red-50/40' : 'border-slate-200 bg-white'
                      }`}
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs text-red-600">{errors.whatsapp}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Keperluan
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={values.topic}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, topic: e.target.value }));
                      if (errors.topic) setErrors((er) => ({ ...er, topic: undefined }));
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200]"
                  >
                    {CONTACT_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                    }}
                    placeholder="Tuliskan pertanyaan atau kebutuhan laundry anda..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#12C200]/30 focus:border-[#12C200] transition-colors ${
                      errors.message ? 'border-red-500 bg-red-50/40' : 'border-slate-200 bg-white'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#12C200] hover:bg-[#0FA800] active:scale-[0.98] disabled:opacity-60 text-white text-sm font-semibold shadow-md shadow-green-600/20 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#12C200]"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line animate-spin text-base" aria-hidden="true" />
                      <span>Mengirim Pesan...</span>
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-fill text-base" aria-hidden="true" />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
