export function ToothMark() {
  return (
    <svg viewBox="0 0 48 44" width="34" height="31" fill="none" stroke="var(--brass)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M25 9C20 4 8 3 7 14c-.6 7 3.500 10 4.500 16C12.500 36 13 41 16 41c4 0 2-13 8-14" />
      <path d="M17 12c8 4 20 1 22-5 4 11-3 17-5 24-1 5-1 10-4 10-4 0-1-9-6-14 5-6 13-9 22-9" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <ToothMark />
      <span>DENT<b>AKORT</b></span>
    </span>
  );
}
