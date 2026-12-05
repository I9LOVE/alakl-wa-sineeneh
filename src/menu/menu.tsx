"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../cart/cart-context";
import { products } from "../cart/catalog";

export default function Menu() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart, cartCount, cartTotal, updateQuantity } = useCart();

  return (
    <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
      {isCartOpen && (
        <button
          type="button"
          className="fixed inset-0 z-[60] cursor-default bg-[#24170f]/35 backdrop-blur-[2px]"
          onClick={() => setIsCartOpen(false)}
          aria-label="إغلاق السلة"
        />
      )}

      <aside
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(390px,92vw)] flex-col bg-[#fffdf8] shadow-[-20px_0_60px_rgba(36,23,15,0.16)] transition-transform duration-300 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isCartOpen}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#24170f]/8 px-5">
          <div>
            <p className="text-xs font-bold text-[#a6462a]">طلبك</p>
            <h2 className="mt-0.5 text-xl font-black">سلة الأكلات</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#24170f]/10 text-2xl leading-none hover:rotate-90 hover:bg-[#f7f2e8]"
            aria-label="إغلاق السلة"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="mt-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f2e8] text-2xl">
                🍽️
              </div>
              <p className="mt-4 font-black">السلة لسه فاضية</p>
              <p className="mt-2 text-sm text-[#75685d]">
                اختار أكلة تحبها وخلّيها علينا.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {cart.map((item) => {
                const product = products.find(
                  (candidate) => candidate.id === item.productId
                );
                if (!product) return null;

                return (
                  <div
                    key={item.productId}
                    className="flex items-center gap-3 rounded-2xl border border-[#24170f]/8 bg-white p-3"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-black">{product.name}</p>
                      <p className="mt-1 text-sm font-bold text-[#a6462a]">
                        {product.price * item.quantity} جنيه
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#24170f]/12 hover:bg-[#f7f2e8]"
                          aria-label={`إنقاص كمية ${product.name}`}
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm font-black">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#24170f] text-white hover:bg-[#a6462a]"
                          aria-label={`زيادة كمية ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-t border-[#24170f]/8 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-bold text-[#75685d]">الإجمالي</span>
            <span className="text-xl font-black">{cartTotal} جنيه</span>
          </div>
          <Link
            href="/checkout"
            aria-disabled={cart.length === 0}
            onClick={(event) => {
              if (cart.length === 0) event.preventDefault();
            }}
            className={`flex w-full items-center justify-center rounded-xl py-3.5 font-black ${
              cart.length === 0
                ? "pointer-events-none bg-[#dcd4c9] text-[#8e8478]"
                : "bg-[#a6462a] text-white hover:-translate-y-0.5 hover:bg-[#84351f]"
            }`}
          >
            إتمام الطلب
          </Link>
        </div>
      </aside>

      <div className="mb-7 flex items-end justify-between gap-4">
        <div className="reveal-up">
          <p className="mb-2 text-sm font-bold text-[#a6462a]">
            اختار أكلك المفضل
          </p>
          <h1 className="text-3xl font-black sm:text-4xl">قائمة الطعام</h1>
        </div>
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex shrink-0 items-center gap-2.5 rounded-full bg-[#24170f] px-4 py-3 text-sm font-black text-white shadow-lg hover:-translate-y-0.5 hover:bg-[#a6462a] sm:px-5"
          aria-label={`فتح السلة بعدد ${cartCount} أكلات`}
        >
          <span aria-hidden="true">🛒</span>
          <span>السلة</span>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs text-[#24170f]">
            {cartCount}
          </span>
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => {
          const quantity =
            cart.find((item) => item.productId === product.id)?.quantity ?? 0;

          return (
            <article
              key={product.id}
              className="reveal-up group overflow-hidden rounded-[1.5rem] border border-[#24170f]/8 bg-[#fffdf8] shadow-[0_12px_35px_rgba(72,45,25,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(72,45,25,0.13)]"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#eadfcf]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-black">{product.name}</h2>
                    <p className="mt-2 min-h-10 text-sm leading-6 text-[#75685d]">
                      {product.description}
                    </p>
                  </div>
                  <p className="shrink-0 rounded-full bg-[#f7eee1] px-3 py-1.5 text-sm font-black text-[#84351f]">
                    {product.price} ج
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-[#f7f2e8] p-1.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product, -1)}
                    disabled={quantity === 0}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-xl shadow-sm disabled:cursor-not-allowed disabled:opacity-35"
                    aria-label={`إنقاص كمية ${product.name}`}
                  >
                    −
                  </button>
                  <p className="text-sm font-black">
                    <span className="text-[#75685d]">الكمية </span>
                    {quantity}
                  </p>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product, 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#a6462a] text-xl text-white shadow-sm hover:bg-[#84351f]"
                    aria-label={`زيادة كمية ${product.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {cartCount > 0 && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-center justify-between rounded-2xl bg-[#24170f] px-5 py-3.5 text-white shadow-[0_16px_40px_rgba(36,23,15,0.28)] sm:hidden"
        >
          <span className="font-black">عرض السلة ({cartCount})</span>
          <span className="font-black text-[#e8c982]">{cartTotal} جنيه</span>
        </button>
      )}
    </div>
  );
}
