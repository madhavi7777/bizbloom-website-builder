export function Logo() {
  return (
    <a href="/#home" className="flex items-center gap-2" aria-label="BizBloom home">
      <img src="/favicon.svg" alt="" className="h-9 w-9" />
      <span className="font-display text-xl font-semibold tracking-tight text-emerald-deep">BizBloom</span>
    </a>
  );
}
