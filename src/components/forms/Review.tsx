import { useEffect, useRef } from 'react';
import { Mail, MessageCircle } from 'lucide-react';

export interface Draft {
  message: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

export default function Review({draft, edit}: {draft:Draft; edit:()=>void}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  return <div className="draft">
    <p className="in-mark">Review and send</p>
    <h2 className="in-name" ref={heading} tabIndex={-1}>Your message</h2>
    <p className="my-4">Nothing has been sent yet. Open your preferred app and tap Send to complete your enquiry.</p>
    <div className="draft-copy">{draft.message}</div>
    <div className="in-actions">
      <a className="in-button" href={draft.whatsappUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} aria-hidden="true" /> WhatsApp
      </a>
      <a className="in-text" href={draft.mailtoUrl}><Mail size={18} aria-hidden="true" /> Email</a>
    </div>
    <button className="mt-5 underline min-h-11 cursor-pointer" type="button" onClick={edit}>Edit details</button>
  </div>;
}
