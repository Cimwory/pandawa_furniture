import { Instagram } from 'lucide-react';

export function InstagramLink() {
  return (
    <a
      href="https://www.instagram.com/homepandawa/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 hover:underline underline-offset-4"
    >
      <Instagram size={17} strokeWidth={1.6} aria-hidden="true" />
      <span className="sr-only">Instagram </span>@homepandawa
    </a>
  );
}
