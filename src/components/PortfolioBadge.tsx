export function PortfolioBadge() {
  return (
    <a
      href="https://www.wallofportfolios.in/portfolios/akhil-krishnan/"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-lg border border-line bg-surface/90 px-2.5 py-1.5 backdrop-blur transition-transform hover:-translate-y-0.5 md:flex"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#070707] text-[13px] text-white">
        ★
      </span>
      <span className="leading-tight">
        <span className="block font-geist text-[7px] font-medium uppercase tracking-[0.14em] text-muted-2">
          Featured on
        </span>
        <span className="block font-geist text-[10px] font-semibold uppercase tracking-[0.04em] text-ink">
          Wall of Portfolios
        </span>
      </span>
    </a>
  );
}
