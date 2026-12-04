import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useDocumentSeo } from '../hooks/useDocumentSeo';

export function ContactPage() {
  useDocumentSeo({
    title: `Contact Us – ${siteConfig.brandName}`,
    description: `Contact the ${siteConfig.brandName} team for app support, shade feedback, or partnership inquiries.`,
    path: '/contact',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#8B224B] hover:text-[#631534]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>

      <h1 className="font-display mt-6 text-3xl font-semibold tracking-tight text-[#23171C] sm:text-4xl">
        Contact Us
      </h1>
      <p className="mt-3 text-base leading-relaxed text-[#57414B]">
        Have a question about {siteConfig.brandName}, feedback on lipstick shades, or need support on Android? Send us a message below.
      </p>

      <div className="mt-8 rounded-2xl border border-[#EADCE1] bg-white p-6 sm:p-8">
        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF0F3] text-[#8B224B]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display mt-4 text-2xl font-semibold text-[#23171C]">
              Message Received
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#57414B]">
              Thank you, {name}. You can also email us directly anytime at{' '}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="font-medium text-[#8B224B] underline underline-offset-2"
              >
                {siteConfig.supportEmail}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setName('');
                setEmail('');
                setMessage('');
                setSubmitted(false);
              }}
              className="mt-6 rounded-lg border border-[#DEC9D2] bg-[#FAF4F6] px-4 py-2 text-sm font-medium text-[#3B1224] hover:bg-[#F3E6EB]"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#D9829B] bg-[#FFF5F7] px-4 py-3 text-sm text-[#7A1B38]"
              >
                {error}
              </div>
            )}

            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#23171C]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="mt-1.5 w-full rounded-xl border border-[#DFC9D1] bg-[#FCF9FA] px-4 py-2.5 text-sm text-[#23171C] placeholder:text-[#9A7E89] focus:border-[#8B224B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8B224B]/20"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#23171C]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#DFC9D1] bg-[#FCF9FA] px-4 py-2.5 text-sm text-[#23171C] placeholder:text-[#9A7E89] focus:border-[#8B224B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8B224B]/20"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-[#23171C]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                className="mt-1.5 w-full rounded-xl border border-[#DFC9D1] bg-[#FCF9FA] px-4 py-2.5 text-sm text-[#23171C] placeholder:text-[#9A7E89] focus:border-[#8B224B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8B224B]/20"
              />
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-[#3B1224] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#541A34] min-h-[44px]"
              >
                Send Message
              </button>

              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="inline-flex items-center gap-2 text-sm text-[#6E5661] hover:text-[#23171C]"
              >
                <Mail className="h-4 w-4 text-[#8B224B]" aria-hidden="true" />
                <span>{siteConfig.supportEmail}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
