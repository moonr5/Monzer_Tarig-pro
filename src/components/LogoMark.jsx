export default function LogoMark({ src, alt, className = "" }) {
  if (!src) return null;

  return (
    <span className={`inline-flex shrink-0 items-center ${className || "h-10"}`}>
      <img src={src} alt={alt} className="max-h-full max-w-full object-contain" loading="lazy" />
    </span>
  );
}
