const TONOS = ["#E8E5E0", "#DAD5CD", "#EEECE8", "#D3CEC6"];

interface Props { src?: string; alt: string; ratio?: string; tono?: number; className?: string }

export function Img({ src, alt, ratio = "3/4", tono = 0, className = "" }: Props) {
  return (
    <div className={`img ${className}`} style={{ aspectRatio: ratio, background: TONOS[tono % TONOS.length] }}>
      {src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : <span className="img-ph" aria-hidden="true">{alt[0]}</span>}
    </div>
  );
}
