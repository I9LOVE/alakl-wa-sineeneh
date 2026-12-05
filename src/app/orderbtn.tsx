import Link from "next/link";

export default function OrderButton() {
  return (
    <div className="flex justify-center pb-8 pt-4">
      <Link
        href="/menu"
        className="group inline-flex items-center gap-3 rounded-full bg-[#a6462a] px-6 py-3.5 text-base font-black text-white shadow-[0_10px_28px_rgba(166,70,42,0.24)] hover:-translate-y-0.5 hover:bg-[#84351f] hover:shadow-[0_14px_34px_rgba(166,70,42,0.30)] sm:px-7"
      >
        اطلب دلوقتي
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-lg transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true">
          ←
        </span>
      </Link>
    </div>
  );
}