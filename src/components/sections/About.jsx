


import React, { useEffect, useRef, useState } from "react";

// Brand Colors
const BRAND_BLUE = "#0b1f3a";
const BRAND_RED = "#c53030";

const ARCH_BG =
  "https://tse1.mm.bing.net/th/id/OIP.QBQomWmviZbwHv15CYQ33AHaEJ?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3";

const BUILDING_IMG =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop";

// Scroll Reveal Hook
const useReveal = () => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShow(true),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, show };
};

const AboutPage = () => {
  const hero = useReveal();
  const journey = useReveal();
  const [tab, setTab] = useState("vision");

  useEffect(() => {
    document.title =
      "About Hiregenyx | Enterprise Staffing & Workforce Solutions";
  }, []);

  return (
    <main className="bg-white text-slate-800">

      {/* ================= HERO SPLIT SECTION ================= */}
      <section className="relative bg-white py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div
            ref={hero.ref}
            className={`transition-all duration-700 ${
              hero.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="text-sm uppercase tracking-widest text-red-600 font-semibold">
              About Hiregenyx
            </span>

            <h1
              className="mt-6 text-5xl lg:text-6xl font-extrabold leading-tight"
              style={{ color: BRAND_BLUE }}
            >
              Strategic Talent.
              <br />
              Enterprise Growth.
            </h1>

            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Hiregenyx partners with government contractors and enterprise
              organizations to deliver compliant, scalable workforce
              solutions. We specialize in staffing, RPO, and proposal
              development services that drive measurable impact.
            </p>

            {/* Tabs */}
            <div className="mt-10 flex gap-4">
              <button
                onClick={() => setTab("vision")}
                className={`px-6 py-3 rounded-md font-semibold transition ${
                  tab === "vision"
                    ? "text-white"
                    : "border"
                }`}
                style={{
                  backgroundColor:
                    tab === "vision" ? BRAND_BLUE : "transparent",
                  borderColor: BRAND_BLUE,
                  color: tab === "vision" ? "white" : BRAND_BLUE,
                }}
              >
                Vision
              </button>

              <button
                onClick={() => setTab("mission")}
                className={`px-6 py-3 rounded-md font-semibold transition ${
                  tab === "mission"
                    ? "text-white"
                    : "border"
                }`}
                style={{
                  backgroundColor:
                    tab === "mission" ? BRAND_RED : "transparent",
                  borderColor: BRAND_RED,
                  color: tab === "mission" ? "white" : BRAND_RED,
                }}
              >
                Mission
              </button>
            </div>

            <div className="mt-6 text-slate-600 max-w-lg">
              {tab === "vision" ? (
                <p>
                  To become a trusted global workforce solutions partner,
                  recognized for operational excellence, innovation, and
                  long-term client success.
                </p>
              ) : (
                <p>
                  To help organizations scale confidently through reliable,
                  compliant, and strategically aligned talent solutions.
                </p>
              )}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src={BUILDING_IMG}
              alt="Corporate Building"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-600 rounded-2xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* ================= DARK STATS STRIP ================= */}
      <section
        className="py-16 text-white"
        style={{ backgroundColor: BRAND_BLUE }}
      >
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">

          <div>
            <h3 className="text-4xl font-bold text-red-500">50+</h3>
            <p className="mt-2 text-slate-300">Clients Served</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-red-500">100+</h3>
            <p className="mt-2 text-slate-300">Professionals Placed</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-red-500">10+</h3>
            <p className="mt-2 text-slate-300">Countries Supported</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-red-500">20+</h3>
            <p className="mt-2 text-slate-300">Core Team Members</p>
          </div>

        </div>
      </section>

      {/* ================= ARCHITECTURE BACKGROUND SECTION ================= */}
      <section
        className="relative py-32 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${ARCH_BG})` }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold">
            Delivering Excellence in Workforce Strategy
          </h2>
          <p className="mt-6 text-lg text-slate-200">
            From federal contracting to enterprise-scale operations,
            Hiregenyx provides structured, compliant, and performance-driven
            workforce solutions tailored to modern business challenges.
          </p>
        </div>
      </section>

      {/* ================= JOURNEY CARDS ================= */}
      <section className="py-24 bg-slate-50">
        <div
          ref={journey.ref}
          className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${
            journey.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2
            className="text-4xl font-bold text-center mb-16"
            style={{ color: BRAND_BLUE }}
          >
            Our Journey
          </h2>

          <div className="grid md:grid-cols-2 gap-10">

            {[
              { year: "2018", text: "Founded to support government contractors with hiring and proposal services." },
              { year: "2020", text: "Launched RPO and staff augmentation for federal programs." },
              { year: "2022", text: "Expanded across multiple regions and enterprise segments." },
              { year: "2025", text: "Delivering scalable GovCon and compliance-focused solutions." },
            ].map((item) => (
              <div
                key={item.year}
                className="bg-white rounded-xl shadow-md p-8 border hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-bold text-red-600">
                  {item.year}
                </h3>
                <p className="mt-4 text-slate-600">{item.text}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

    </main>
  );
};

export default AboutPage;
