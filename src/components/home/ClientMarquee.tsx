import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { ClientItem } from '@/types/business';

interface ClientMarqueeProps {
  clients: ClientItem[];
}

export default function ClientMarquee({ clients }: ClientMarqueeProps) {
  const [paused, setPaused] = useState(false);

  // Gracefully hide when no verified client logos exist
  if (!clients || clients.length === 0) {
    return null;
  }

  const marqueeItems = clients.length >= 4 ? [...clients, ...clients] : clients;

  return (
    <section
      aria-label="Client Partners"
      className="bg-white text-[#101318] py-16 border-b border-[#DCE1E8] overflow-hidden"
    >
      <div className="ue-container flex items-center justify-between gap-4 mb-8">
        <div>
          <p className="type-label text-[#005AA5]">Trusted By Businesses</p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight mt-1">
            Client Partners
          </h2>
        </div>

        {clients.length >= 4 && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#DCE1E8] hover:border-[#101318] font-mono text-xs uppercase tracking-wider rounded-[2px]"
          >
            {paused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        )}
      </div>

      {clients.length >= 4 ? (
        <div className="overflow-hidden">
          <div className="ue-marquee-track gap-12 items-center" data-paused={paused ? 'true' : 'false'}>
            {marqueeItems.map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="flex items-center justify-center px-6 py-4 min-w-[180px] h-[88px] grayscale hover:grayscale-0 transition-all"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-[52px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="ue-container grid grid-cols-2 sm:grid-cols-3 gap-6">
          {clients.map((client) => (
            <div
              key={client.id}
              className="flex items-center justify-center p-6 border border-[#DCE1E8] bg-[#F7F8FA] rounded-[2px] h-[100px]"
            >
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className="max-h-[56px] w-auto object-contain"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
