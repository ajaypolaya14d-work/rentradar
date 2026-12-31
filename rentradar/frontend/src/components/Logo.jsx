export default function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-xl font-extrabold">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 31S4 20 4 13a12 12 0 0 1 24 0c0 7-12 18-12 18Z" fill="#0F7A61" />
        <circle cx="16" cy="13" r="7" fill="none" stroke="#fff" strokeWidth="1.5" />
        <path d="M16 13 21 8" stroke="#F2A93B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="16" cy="13" r="2" fill="#fff" />
      </svg>
      RentRadar
    </span>
  );
}
