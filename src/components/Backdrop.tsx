/** Faint floor grid behind the home page. Plain CSS: it replaced a 939 KB WebGL scene that looked the same. */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]">
      <div className="absolute inset-x-0 bottom-0 h-[42%] overflow-hidden [mask-image:linear-gradient(to_top,#000_35%,transparent)] [perspective:420px]">
        <div className="absolute -inset-x-full bottom-0 h-[260%] origin-bottom bg-[linear-gradient(to_right,rgba(255,255,255,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.09)_1px,transparent_1px)] bg-[position:center_bottom] bg-[size:110px_110px] [transform:rotateX(74deg)]" />
      </div>
    </div>
  );
}
