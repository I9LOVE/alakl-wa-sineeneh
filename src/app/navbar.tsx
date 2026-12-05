"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const currentPage = usePathname();

  function getLinkStyle(path: string) {
    const baseStyle = "relative px-2 py-2 text-sm font-bold transition-colors duration-200 sm:text-[15px]";

    if (currentPage === path) {
      return baseStyle + " text-[#24170f] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:rounded-full after:bg-[#a6462a]";
    }

    return baseStyle + " text-[#75685d] hover:text-[#24170f]";
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#24170f]/[0.07] bg-[#f7f2e8]/92 text-[#24170f] backdrop-blur-xl">
      <nav aria-label="التنقل الرئيسي" className="mx-auto grid h-[72px] w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12">
        <div className="flex items-center">
          <Link href="/" aria-label="الصفحة الرئيسية" className="group flex items-center gap-2.5">
            <span className="flex h-11 w-11 overflow-hidden rounded-full border border-[#24170f]/10 bg-white shadow-sm transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-[1.03]">
              <Image
                src="/Messenger_creation_ACB7DC2C-7AB6-4CBB-817C-DE6ACAA416C2.webp"
                alt="شعار الأكل وسنينه"
                width={44}
                height={44}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="hidden text-sm font-black leading-5 sm:block">
              الأكل<br />وسنينه
            </span>
          </Link>
        </div>

        <ul className="flex items-center gap-3 sm:gap-7">
          <li><Link href="/" className={getLinkStyle("/")}>الرئيسية</Link></li>
          <li><Link href="/menu" className={getLinkStyle("/menu")}>القائمة</Link></li>
        </ul>

        <div className="flex justify-end">
          {currentPage !== "/checkout" && (
            <Link href="/menu" className="flex h-10 items-center rounded-full border border-[#24170f]/10 bg-white px-4 text-sm font-bold shadow-sm hover:-translate-y-0.5 hover:border-[#a6462a]/25 hover:shadow-md">
              اطلب أكل
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}