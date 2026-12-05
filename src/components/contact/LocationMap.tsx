import { contact } from "@/content/contact";

export function LocationMap() {
  return (
    <div className="mt-10">
      <div className="aspect-video overflow-hidden rounded-2xl bg-mist">
        {contact.mapQuery ? (
          <iframe
            title="Vinds Tea location map"
            src={`https://maps.app.goo.gl/UjDG61jUcJQhBNKe8`}
            className="h-full w-full border-0 grayscale transition-[filter] duration-700 hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-ink/60">
            Map appears once the address is added
          </div>
        )}
      </div>
      <a
        href={contact.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm text-forest underline underline-offset-4 hover:text-leaf"
      >
        Open in Google Maps
      </a>
    </div>
  );
}