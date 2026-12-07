const base =
  "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-bold text-white transition hover:brightness-110 active:scale-[0.98]";

interface ShareProps {
  url: string;
  text: string;
  className?: string;
}

export function XShareButton({ url, text, className = "" }: ShareProps) {
  const href = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#1a1a1a] ${className}`}>
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      Xでシェア
    </a>
  );
}

export function LineShareButton({ url, text, className = "", label = "LINEで送る" }: ShareProps & { label?: string }) {
  const href = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#06C755] ${className}`}>
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
        <path d="M12 2.5C6.2 2.5 1.5 6.3 1.5 11c0 4.2 3.7 7.7 8.8 8.4.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6 1.1-.5 6-3.5 8.2-6.1 1.5-1.6 2.3-3.3 2.3-5.3 0-4.7-4.7-8.5-10.5-8.5Z" />
      </svg>
      {label}
    </a>
  );
}

export function ShareButtons({ url, text }: { url: string; text: string }) {
  return (
    <div className="flex gap-3">
      <XShareButton url={url} text={text} />
      <LineShareButton url={url} text={text} />
    </div>
  );
}
