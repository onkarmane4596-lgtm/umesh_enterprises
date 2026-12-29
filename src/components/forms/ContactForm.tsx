import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { BUSINESS } from '@/config/business';
import {
  contactFormSchema,
  type ContactFormValues,
  normalizePhoneInput
} from '@/lib/validation/enquiry';
import { buildWhatsAppLink } from '@/lib/utils/whatsapp';

export default function ContactForm() {
  const [readyLinks, setReadyLinks] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    fullName: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onBlur',
    defaultValues: {
      preferredContactMethod: 'whatsapp'
    }
  });

  const onSubmit = (values: ContactFormValues) => {
    const messageBody = [
      'Hello Umesh Enterprises,',
      `Subject: ${values.subject}`,
      `Name: ${values.fullName}`,
      values.companyName ? `Company: ${values.companyName}` : '',
      `Mobile: ${values.mobileNumber}`,
      values.email ? `Email: ${values.email}` : '',
      `Preferred Contact: ${values.preferredContactMethod.toUpperCase()}`,
      '',
      values.message
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = buildWhatsAppLink(messageBody);
    const mailtoUrl = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(messageBody)}`;

    setReadyLinks({
      whatsappUrl,
      mailtoUrl,
      fullName: values.fullName
    });
  };

  const inputClass =
    'w-full px-3.5 py-3 bg-white border border-[#767676]/60 focus:border-[#005AA5] rounded-[2px] text-[#101318] min-h-[48px]';
  const labelClass = 'block text-sm font-semibold text-[#101318] mb-1.5';
  const errorClass = 'mt-1.5 text-xs font-medium text-[#B81419]';

  return (
    <div className="bg-white border border-[#DCE1E8] p-6 sm:p-8 rounded-[2px]">
      {readyLinks ? (
        <div role="status" aria-live="polite" className="space-y-5">
          <div className="flex items-start gap-3 text-[#005AA5]">
            <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#101318]">
                Enquiry Ready to Send
              </h3>
              <p className="text-sm text-[#4E5766] mt-1">
                Thank you, {readyLinks.fullName}. Dispatch your enquiry directly via WhatsApp or
                Email below:
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={readyLinks.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#25D366] text-[#090D13] font-mono text-xs font-bold uppercase tracking-wider rounded-[2px] touch-target"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Send on WhatsApp →
            </a>
            <a
              href={readyLinks.mailtoUrl}
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#090D13] text-white font-mono text-xs font-semibold uppercase tracking-wider rounded-[2px] touch-target"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Send via Email
            </a>
            <button
              type="button"
              onClick={() => setReadyLinks(null)}
              className="px-4 py-3.5 border border-[#DCE1E8] font-mono text-xs uppercase rounded-[2px]"
            >
              Edit
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <h2 className="font-display text-3xl font-bold uppercase text-[#101318] border-b border-[#DCE1E8] pb-3">
            Send a Message
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Full Name <span className="text-[#E31E24]" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.fullName)}
                {...register('fullName')}
                className={inputClass}
              />
              {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
            </div>

            <div>
              <label htmlFor="contact-company" className={labelClass}>
                Company <span className="text-xs font-normal text-[#4E5766]">(Optional)</span>
              </label>
              <input
                id="contact-company"
                type="text"
                autoComplete="organization"
                {...register('companyName')}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className={labelClass}>
                Mobile Number <span className="text-[#E31E24]" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98XXX XXXXX"
                required
                aria-invalid={Boolean(errors.mobileNumber)}
                {...register('mobileNumber', {
                  onBlur: (e) => {
                    e.target.value = normalizePhoneInput(e.target.value);
                  }
                })}
                className={inputClass}
              />
              {errors.mobileNumber && <p className={errorClass}>{errors.mobileNumber.message}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email <span className="text-xs font-normal text-[#4E5766]">(Optional)</span>
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                aria-invalid={Boolean(errors.email)}
                {...register('email')}
                className={inputClass}
              />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className={labelClass}>
              Subject <span className="text-[#E31E24]" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="e.g. Office branding & acrylic signage enquiry"
              required
              aria-invalid={Boolean(errors.subject)}
              {...register('subject')}
              className={inputClass}
            />
            {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message <span className="text-[#E31E24]" aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              aria-invalid={Boolean(errors.message)}
              {...register('message')}
              className="w-full px-3.5 py-3 bg-white border border-[#767676]/60 focus:border-[#005AA5] rounded-[2px] text-[#101318]"
            />
            {errors.message && <p className={errorClass}>{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-4 bg-[#E31E24] hover:bg-[#B81419] text-white font-mono text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors touch-target"
          >
            Continue to Send →
          </button>
        </form>
      )}
    </div>
  );
}
