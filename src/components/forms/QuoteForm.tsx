import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Review, { type Draft } from './Review';
import { INDUSTRIES } from '@/data/industries';
import { SERVICES } from '@/data/services';
import {
  quoteFormSchema,
  type QuoteFormValues,
  normalizePhoneInput
} from '@/lib/validation/enquiry';
import { buildQuoteMessage, buildQuoteMailtoLink, buildQuoteWhatsAppLink } from '@/lib/utils/whatsapp';

export default function QuoteForm() {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [step, setStep] = useState(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const showStep = (next: number) => {
    setDraft(null);
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({preventScroll:true});
      heading.current?.scrollIntoView({block:'start',behavior:'instant'});
    });
  };

  const {
    register,
    trigger,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    mode: 'onBlur',
    defaultValues: {
      service: 'general',
      cityLocation: 'Pune',
      preferredContactMethod: 'whatsapp',
      measurementUnit: 'feet',
      placement: 'outdoor',
      illumination: 'illuminated',
      installationRequired: 'yes',
      artworkAvailability: 'unsure'
    }
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sector = INDUSTRIES.find(i => i.slug === params.get('industry'));
    if (sector) setValue('projectDescription', sector.name + ' — ');
    const preselected = params.get('service');
    if (preselected && SERVICES.some((s) => s.slug === preselected)) {
      setValue('service', preselected as QuoteFormValues['service']);
    }
  }, [setValue]);

  const selectedService = watch('service');
  const emailRequired = watch('preferredContactMethod') === 'email';

  const onSubmit = (values: QuoteFormValues) => {
    const srvObj = SERVICES.find((s) => s.slug === values.service);
    const serviceLabel = srvObj ? srvObj.name : 'General Branding & Printing';
    const whatsappUrl = buildQuoteWhatsAppLink(values, serviceLabel);
    const mailtoUrl = buildQuoteMailtoLink(values, serviceLabel);

    setDraft({whatsappUrl, mailtoUrl, message:buildQuoteMessage(values, serviceLabel)});
  };

  const inputClass =
    'w-full px-3.5 py-3 bg-white border border-[#767676]/60 focus:border-[#005AA5] rounded-[2px] text-[#101318] min-h-[48px] transition-colors';
  const labelClass = 'block text-sm font-semibold text-[#101318] mb-1.5';
  const errorClass = 'mt-1.5 text-xs font-medium text-[#B81419]';

  if (draft) return <Review draft={draft} edit={() => showStep(1)} />;
  const advance = async () => {
    if (await trigger(['service','projectDescription'],{shouldFocus:true})) showStep(2);
  };
  return (
    <form className="brief-form" noValidate onSubmit={event=>{
      if (step===1) {
        event.preventDefault();
        void advance();
      } else {
        void handleSubmit(onSubmit)(event);
      }
    }}>
      <p className="in-mark">Step 0{step} / 02</p>
      <h2 ref={heading} tabIndex={-1} className="in-name">{step === 1 ? 'Your project' : 'Your contact details'}</h2>
      <div className="form-track"><span style={{width:step===1?'50%':'100%'}} /></div>
      <div hidden={step!==1} className="space-y-5">
            <div>
              <label htmlFor="quote-service" className={labelClass}>
                What do you need? <span className="text-[#E31E24]" aria-hidden="true">*</span>
              </label>
              <select
                id="quote-service"
                required
                {...register('service')}
                className={inputClass}
              >
                {SERVICES.map((srv) => (
                  <option key={srv.slug} value={srv.slug}>
                    {srv.name}
                  </option>
                ))}
                <option value="general">Multiple services or unsure</option>
              </select>
            </div>
          <div>
            <label htmlFor="quote-description" className={labelClass}>
              Project Description <span className="text-[#E31E24]" aria-hidden="true">*</span>
            </label>
            <textarea
              id="quote-description"
              rows={4}
              required
              placeholder="Briefly describe what you need designed, printed, cut, or installed..."
              aria-invalid={Boolean(errors.projectDescription)}
              aria-describedby={errors.projectDescription ? 'quote-desc-err' : undefined}
              {...register('projectDescription')}
              className="w-full px-3.5 py-3 bg-white border border-[#767676]/60 focus:border-[#005AA5] rounded-[2px] text-[#101318]"
            />
            {errors.projectDescription && (
              <p id="quote-desc-err" className={errorClass}>
                {errors.projectDescription.message}
              </p>
            )}
          </div>


        <details className="brief-more" key={selectedService}>
          <summary>Sizes, quantity and specifications <span>(optional)</span></summary>
          <div className="space-y-5 pt-5">
          {/* Conditional Service-Specific Specifications */}
          {selectedService === 'signage-solutions' && (
            <fieldset className="bg-[#F7F8FA] border border-[#DCE1E8] p-5 rounded-[2px] space-y-4">
              <legend className="px-2 font-mono text-xs uppercase tracking-wider text-[#005AA5] font-semibold">
                Signage Specifications (Optional)
              </legend>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="signWidth" className={labelClass}>
                    Approx. Width
                  </label>
                  <input id="signWidth" type="text" placeholder="e.g. 12" {...register('signWidth')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="signHeight" className={labelClass}>
                    Approx. Height
                  </label>
                  <input id="signHeight" type="text" placeholder="e.g. 3" {...register('signHeight')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="measurementUnit" className={labelClass}>
                    Unit
                  </label>
                  <select id="measurementUnit" {...register('measurementUnit')} className={inputClass}>
                    <option value="feet">Feet</option>
                    <option value="inches">Inches</option>
                    <option value="mm">mm</option>
                    <option value="cm">cm</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="placement" className={labelClass}>
                    Placement
                  </label>
                  <select id="placement" {...register('placement')} className={inputClass}>
                    <option value="outdoor">Outdoor Facade</option>
                    <option value="indoor">Indoor Reception / Wall</option>
                    <option value="both">Indoor &amp; Outdoor</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="illumination" className={labelClass}>
                    LED Illumination
                  </label>
                  <select id="illumination" {...register('illumination')} className={inputClass}>
                    <option value="illuminated">Illuminated (LED)</option>
                    <option value="non-illuminated">Non-Illuminated</option>
                    <option value="unsure">Need Recommendation</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="installationRequired" className={labelClass}>
                    Installation Required?
                  </label>
                  <select id="installationRequired" {...register('installationRequired')} className={inputClass}>
                    <option value="yes">Yes — Site Mounting Needed</option>
                    <option value="no">No — Fabrication Only</option>
                  </select>
                </div>
              </div>
            </fieldset>
          )}

          {selectedService === 'printing-solutions' && (
            <fieldset className="bg-[#F7F8FA] border border-[#DCE1E8] p-5 rounded-[2px] space-y-4">
              <legend className="px-2 font-mono text-xs uppercase tracking-wider text-[#005AA5] font-semibold">
                Printing Specifications (Optional)
              </legend>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="finishedSize" className={labelClass}>
                    Finished Size
                  </label>
                  <input id="finishedSize" type="text" placeholder="e.g. A4, 3.5x2 in, 6x4 ft" {...register('finishedSize')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="materialPreference" className={labelClass}>
                    Paper / Substrate Preference
                  </label>
                  <input id="materialPreference" type="text" placeholder="e.g. 300 GSM Matte, Acrylic, Vinyl" {...register('materialPreference')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="artworkAvailability" className={labelClass}>
                    Artwork Status
                  </label>
                  <select id="artworkAvailability" {...register('artworkAvailability')} className={inputClass}>
                    <option value="print-ready">Print-Ready File Available</option>
                    <option value="needs-design">Design Assistance Needed</option>
                    <option value="unsure">Not Sure Yet</option>
                  </select>
                </div>
              </div>
            </fieldset>
          )}

          {selectedService === 'corporate-branding' && (
            <fieldset className="bg-[#F7F8FA] border border-[#DCE1E8] p-5 rounded-[2px] space-y-4">
              <legend className="px-2 font-mono text-xs uppercase tracking-wider text-[#005AA5] font-semibold">
                Branding Rollout Details (Optional)
              </legend>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="brandingType" className={labelClass}>
                    Branding Type
                  </label>
                  <input id="brandingType" type="text" placeholder="Office, Retail, Vehicle, Glass" {...register('brandingType')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="locationCount" className={labelClass}>
                    Number of Locations / Vehicles
                  </label>
                  <input id="locationCount" type="text" placeholder="e.g. 1 office / 4 vans" {...register('locationCount')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="surfaceDetails" className={labelClass}>
                    Surface Details
                  </label>
                  <input id="surfaceDetails" type="text" placeholder="Glass, Painted Wall, ACP" {...register('surfaceDetails')} className={inputClass} />
                </div>
              </div>
            </fieldset>
          )}

          <div className="grid sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="quote-dimensions" className={labelClass}>
                General Dimensions <span className="text-xs font-normal text-[#4E5766]">(Optional)</span>
              </label>
              <input id="quote-dimensions" type="text" placeholder="e.g. 8ft x 4ft" {...register('dimensions')} className={inputClass} />
            </div>

            <div>
              <label htmlFor="quote-quantity" className={labelClass}>
                Quantity <span className="text-xs font-normal text-[#4E5766]">(Optional)</span>
              </label>
              <input id="quote-quantity" type="text" placeholder="e.g. 500 pcs / 2 signs" {...register('quantity')} className={inputClass} />
            </div>

            <div>
              <label htmlFor="quote-date" className={labelClass}>
                Target Date <span className="text-xs font-normal text-[#4E5766]">(Optional)</span>
              </label>
              <input id="quote-date" type="date" {...register('preferredCompletionDate')} className={inputClass} />
            </div>
          </div>

          </div>
        </details>
      </div>
      <div hidden={step!==2} className="space-y-5">
          <fieldset className="space-y-2">
            <legend className={labelClass}>Preferred Contact Method</legend>
            <div className="flex flex-wrap gap-4">
              {(['whatsapp', 'phone', 'email'] as const).map((method) => (
                <label key={method} className="inline-flex items-center gap-2 cursor-pointer py-1">
                  <input
                    type="radio"
                    value={method}
                    {...register('preferredContactMethod')}
                    className="accent-[#005AA5] w-4 h-4"
                  />
                  <span className="text-sm font-medium capitalize text-[#101318]">
                    {method === 'whatsapp' ? 'WhatsApp' : method}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="quote-fullName" className={labelClass}>
                Full Name <span className="text-[#E31E24]" aria-hidden="true">*</span>
              </label>
              <input
                id="quote-fullName"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'quote-fullName-err' : undefined}
                {...register('fullName')}
                className={inputClass}
              />
              {errors.fullName && (
                <p id="quote-fullName-err" className={errorClass}>
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-companyName" className={labelClass}>
                Company Name <span className="text-xs font-normal text-[#4E5766]">(Optional)</span>
              </label>
              <input
                id="quote-companyName"
                type="text"
                autoComplete="organization"
                {...register('companyName')}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="quote-mobileNumber" className={labelClass}>
                Mobile / WhatsApp Number <span className="text-[#E31E24]" aria-hidden="true">*</span>
              </label>
              <input
                id="quote-mobileNumber"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98XXX XXXXX"
                required
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={errors.mobileNumber ? 'quote-mobile-err' : undefined}
                {...register('mobileNumber', {
                  onBlur: (e) => {
                    e.target.value = normalizePhoneInput(e.target.value);
                  }
                })}
                className={inputClass}
              />
              {errors.mobileNumber && (
                <p id="quote-mobile-err" className={errorClass}>
                  {errors.mobileNumber.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-email" className={labelClass}>
                Email {emailRequired ? "*" : "(optional)"}
              </label>
              <input
                id="quote-email" required={emailRequired}
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'quote-email-err' : undefined}
                {...register('email')}
                className={inputClass}
              />
              {errors.email && (
                <p id="quote-email-err" className={errorClass}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-cityLocation" className={labelClass}>
                City / Project Location <span className="text-[#E31E24]" aria-hidden="true">*</span>
              </label>
              <input
                id="quote-cityLocation"
                type="text"
                placeholder="e.g. Viman Nagar, Pune"
                required
                aria-invalid={Boolean(errors.cityLocation)}
                aria-describedby={errors.cityLocation ? 'quote-city-err' : undefined}
                {...register('cityLocation')}
                className={inputClass}
              />
              {errors.cityLocation && (
                <p id="quote-city-err" className={errorClass}>
                  {errors.cityLocation.message}
                </p>
              )}
            </div>

          </div>
      </div>
      <div className="in-actions">
        {step===2 && <button type="button" className="underline py-3 cursor-pointer" onClick={()=>showStep(1)}>Back</button>}
        <button type="submit" className="in-button">{step===1?'Continue':'Review request'}</button>
      </div>
      <p className="text-sm text-[#4E5766] mt-4">Review your request before sending it by WhatsApp or email.</p>
    </form>
  );
}
