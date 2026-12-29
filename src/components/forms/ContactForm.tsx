import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Review, { type Draft } from './Review';
import { BUSINESS } from '@/config/business';
import {
  contactFormSchema,
  type ContactFormValues,
  normalizePhoneInput
} from '@/lib/validation/enquiry';
import { buildWhatsAppLink } from '@/lib/utils/whatsapp';

export default function ContactForm() {
  const [draft, setDraft] = useState<Draft | null>(null);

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
      '',
      values.message
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = buildWhatsAppLink(messageBody);
    const mailtoUrl = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(messageBody)}`;

    setDraft({message:messageBody, whatsappUrl, mailtoUrl});
  };

  const inputClass =
    'w-full px-3.5 py-3 bg-white border border-[#767676]/60 focus:border-[#005AA5] rounded-[2px] text-[#101318] min-h-[48px]';
  const labelClass = 'block text-sm font-semibold text-[#101318] mb-1.5';
  const errorClass = 'mt-1.5 text-xs font-medium text-[#B81419]';

  if (draft) return <Review draft={draft} edit={()=>{
    setDraft(null);
    requestAnimationFrame(()=>document.getElementById('contact-name')?.focus());
  }} />;
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="brief-form space-y-5">
      <h2 className="in-name">Send a message</h2>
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
                aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                {...register('fullName')}
                className={inputClass}
              />
              {errors.fullName && <p id="err-fullName" className={errorClass}>{errors.fullName.message}</p>}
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
                aria-invalid={Boolean(errors.mobileNumber)} aria-describedby={errors.mobileNumber ? 'err-mobileNumber' : undefined}
                {...register('mobileNumber', {
                  onBlur: (e) => {
                    e.target.value = normalizePhoneInput(e.target.value);
                  }
                })}
                className={inputClass}
              />
              {errors.mobileNumber && <p id="err-mobileNumber" className={errorClass}>{errors.mobileNumber.message}</p>}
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
                aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'err-email' : undefined}
                {...register('email')}
                className={inputClass}
              />
              {errors.email && <p id="err-email" className={errorClass}>{errors.email.message}</p>}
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
              aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'err-subject' : undefined}
              {...register('subject')}
              className={inputClass}
            />
            {errors.subject && <p id="err-subject" className={errorClass}>{errors.subject.message}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message <span className="text-[#E31E24]" aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'err-message' : undefined}
              {...register('message')}
              className="w-full px-3.5 py-3 bg-white border border-[#767676]/60 focus:border-[#005AA5] rounded-[2px] text-[#101318]"
            />
            {errors.message && <p id="err-message" className={errorClass}>{errors.message.message}</p>}
          </div>

      <button type="submit" className="in-button">Review message</button>
      <p className="text-sm text-[#4E5766]">You’ll choose WhatsApp or email after reviewing your message.</p>
    </form>
  );
}
