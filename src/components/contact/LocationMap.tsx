"use client";

import { useState } from "react";
import { ContactIcon } from "@/components/ui/ContactIcon";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { contact } from "@/content/contact";
import { location, locationLabel } from "@/content/claims";

export function LocationMap() {
  const [live, setLive] = useState(false);
  const q = encodeURIComponent(location.address);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  return (
    <div className="mt-10">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
        {live ? (
          <iframe
            title="Vinds Tea location map"
            src={`https://maps.google.com/maps?q=${q}&z=16&output=embed`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 400 225"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full text-ivory/15"
              fill="none"
              stroke="currentColor"
            >
              <path d="M0 56H400M0 112H400M0 168H400M100 0V225M200 0V225M300 0V225" />
              <path d="M0 190C120 150 180 120 400 40M60 225C110 150 230 110 330 0" strokeWidth="2" />
              <circle cx="200" cy="112" r="40" />
              <circle cx="200" cy="112" r="80" />
              <circle cx="200" cy="112" r="120" />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <span className="relative grid h-14 w-14 place-items-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ivory/30" />
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-ivory text-deep">
                  <ContactIcon name="pin" />
                </span>
              </span>
            </div>
            <div className="glass-card absolute inset-x-4 bottom-4 rounded-xl p-4 text-ivory">
              <p className="label text-ivory/60">{locationLabel}</p>
              <p className="mt-1 text-sm leading-relaxed">{location.address}</p>
            </div>
          </>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
        <ArrowLink href={directions} external>
          Get directions
        </ArrowLink>
        <ArrowLink href={contact.mapLink} external>
          Open in Google Maps
        </ArrowLink>
        {!live && (
          <button
            type="button"
            onClick={() => setLive(true)}
            className="group label inline-flex items-center gap-3 border-b border-current/30 pb-1.5 transition-colors hover:border-current"
          >
            View interactive map
          </button>
        )}
      </div>
    </div>
  );
}