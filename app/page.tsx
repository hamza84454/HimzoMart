"use client";
import Image from "next/image";

export default function Page() {
  const categories = [
    "Buttons",
    "Zippers",
    "Threads",
    "Accessories",
    "Elastic",
    "Garment Materials",
  ];

  const products = [
    {
      name: "Premium Metal Buttons",
      price: "PKR 180",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Luxury Tailoring Thread",
      price: "PKR 250",
      image:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Heavy Duty Zipper",
      price: "PKR 120",
      image:
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Tailoring Accessories Kit",
      price: "PKR 350",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">

      {/* NAVBAR */}
      <header className="border-b border-white/10 sticky top-0 z-50 backdrop-blur-xl bg-black/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-black tracking-widest">
              HIMZOMART
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-sm text-zinc-300">
            <a href="#" className="hover:text-white transition">
              Home
            </a>

            <a href="#categories" className="hover:text-white transition">
              Categories
            </a>

            <a href="#products" className="hover:text-white transition">
              Products
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>

          <button
            onClick={() =>
              window.open(
                "https://wa.me/923074892825",
                "_blank"
              )
            }
            className="bg-white text-black px-5 py-2.5 rounded-full font-semibold hover:scale-105 transition"
          >
            WhatsApp
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1600&auto=format&fit=crop"
            alt="hero"
            fill
            className="object-cover opacity-30"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-32 lg:py-44">

          <div className="max-w-3xl">

            <p className="uppercase tracking-[0.4em] text-zinc-400 text-xs">
              Premium Wholesale Tailoring Store
            </p>

            <h2 className="text-5xl lg:text-7xl font-black leading-tight mt-6">
              High Quality
              <span className="block text-zinc-400">
                Tailoring Supplies
              </span>
            </h2>

            <p className="mt-8 text-zinc-300 text-lg leading-relaxed max-w-2xl">
              HimzoMart provides premium tailoring accessories,
              zippers, buttons, threads and wholesale garment materials
              for businesses and resellers.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/923074892825",
                    "_blank"
                  )
                }
                className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
              >
                Order on WhatsApp
              </button>

              <button className="border border-white/20 px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
                Explore Products
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* CATEGORIES */}
      <section
        id="categories"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-24"
      >

        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-zinc-500 uppercase tracking-[0.3em] text-xs">
              Product Categories
            </p>

            <h2 className="text-4xl lg:text-5xl font-black mt-4">
              Browse Categories
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">

          {categories.map((item) => (
            <div
              key={item}
              className="bg-[#111111] border border-white/10 rounded-3xl p-6 text-center hover:-translate-y-2 hover:border-white/30 transition duration-300 cursor-pointer"
            >
              <h3 className="font-semibold">
                {item}
              </h3>
            </div>
          ))}

        </div>

      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-10"
      >

        <div className="flex items-center justify-between mb-14">

          <div>
            <p className="text-zinc-500 uppercase tracking-[0.3em] text-xs">
              Featured Collection
            </p>

            <h2 className="text-4xl lg:text-5xl font-black mt-4">
              Best Selling Products
            </h2>
          </div>

          <button className="border border-white/10 px-5 py-3 rounded-full text-sm hover:border-white/30 transition">
            View All
          </button>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((item, index) => (
            <div
              key={index}
              className="bg-[#111111] rounded-[30px] overflow-hidden border border-white/10 hover:border-white/30 transition duration-300 hover:-translate-y-2"
            >

              <div className="relative h-72 overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-6">

                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="text-zinc-400 mt-2">
                  Premium Quality
                </p>

                <div className="flex items-center justify-between mt-6">

                  <p className="text-lg font-bold">
                    {item.price}
                  </p>

                  <button
                    onClick={() =>
                      window.open(
                        "https://wa.me/923074892825",
                        "_blank"
                      )
                    }
                    className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition"
                  >
                    Order
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* CONTACT BANNER */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-24"
      >

        <div className="rounded-[40px] border border-white/10 bg-gradient-to-b from-[#111111] to-black p-12 lg:p-20 text-center">

          <p className="text-zinc-500 uppercase tracking-[0.3em] text-xs">
            Contact HimzoMart
          </p>

          <h2 className="text-5xl lg:text-7xl font-black mt-6 leading-tight">
            Ready For
            <span className="block text-zinc-500">
              Wholesale Orders?
            </span>
          </h2>

          <p className="text-zinc-400 text-lg mt-8 max-w-2xl mx-auto leading-relaxed">
            Contact HimzoMart for premium tailoring accessories,
            garment supplies and wholesale business inquiries.
          </p>

          <button
            onClick={() =>
              window.open(
                "https://wa.me/923074892825",
                "_blank"
              )
            }
            className="mt-10 bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            Contact on WhatsApp
          </button>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col lg:flex-row items-center justify-between gap-6">

          <div>
            <h3 className="text-2xl font-black tracking-widest">
              HIMZOMART
            </h3>

            <p className="text-zinc-500 mt-2 text-sm">
              Premium Wholesale Tailoring Supplier
            </p>
          </div>

          <p className="text-zinc-600 text-sm">
            © 2026 HimzoMart — All Rights Reserved.
          </p>

        </div>

      </footer>

    </main>
  );
}