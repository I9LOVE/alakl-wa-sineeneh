import Image from "next/image";
import Navbar from "./navbar";
import OrderButton from "./orderbtn";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f2e8]">
      <Navbar />

      <section className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-12 lg:py-14">
        <div className="reveal-up relative z-10 text-right lg:pr-4">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#a6462a]/15 bg-white/70 px-4 py-2 text-sm font-bold text-[#84351f] backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#d6a84b]" />
            أكل بيتى، بطعم أصيل
          </div>

          <h1 className="max-w-2xl text-[clamp(3rem,8vw,6.7rem)] font-black leading-[1.02] tracking-tight text-[#24170f]">
            الطعم اللي
            <br />
            يفكّرك بِلَمّة البيت
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#75685d] sm:text-lg">
            أكلات مصرية متحضّرة بحب، بمقادير بسيطة ونظيفة. اختار وجبتك واطلبها
            بسهولة.
          </p>

          <div className="mt-8">
            <OrderButton />
          </div>
        </div>

        <div className="reveal-up-delay relative mx-auto w-full max-w-[680px] lg:mx-0">
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] bg-[#d9c5ab] shadow-[0_24px_70px_rgba(72,45,25,0.18)] sm:aspect-[4/3] lg:aspect-[5/6]">
            <Image
              src="/Egyptian Feast by the Nile.png"
              alt="مائدة مصرية متنوعة"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              priority
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

            <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-2xl border border-white/30 bg-white/90 px-4 py-3 text-right shadow-xl backdrop-blur-md sm:bottom-6 sm:right-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#a6462a] text-lg text-white">
                ✓
              </div>
              <div>
                <p className="text-sm font-black text-[#24170f]">من مطبخ بيتنا</p>
                <p className="mt-0.5 text-xs text-[#75685d]">
                  طازج ومتحضّر بطلبك
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 top-8 hidden h-20 w-20 rounded-full border border-[#d6a84b]/60 sm:block" />
        </div>
      </section>
    </main>
  );
}
