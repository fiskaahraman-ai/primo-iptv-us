'use client';
import { useEffect, useState } from 'react';
import { IconChat, IconClose } from './Icons';
import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('pmo-tip-closed')) return undefined;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const closeTip = () => {
    setTip(false);
    sessionStorage.setItem('pmo-tip-closed', '1');
  };

  return (
    <div className="pmo-float">
      {tip && (
        <div className="pmo-float-tip" role="status">
          <p>Stuck on a step or unsure about a plan? Message us on WhatsApp, any hour.</p>
          <button type="button" onClick={closeTip} aria-label="Dismiss this tip"><IconClose width={18} height={18} /></button>
        </div>
      )}
      <a className="pmo-float-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Message Primo IPTV on WhatsApp">
        <IconChat width={28} height={28} />
      </a>
    </div>
  );
}
