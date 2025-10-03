import React, { useState, useRef, useEffect } from "react";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (el?.animate) {
      el.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 650, easing: "cubic-bezier(.2,.9,.2,1)", fill: "forwards" }
      );
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      inputRef.current?.focus();
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
    setEmail("");
  };

  return (
    <section
      className="-mx-4 sm:-mx-[10%] relative overflow-hidden py-20 sm:py-28 bg-gradient-to-b from-[#fbf7ff]/5 via-[#201227] to-[#2d183a] text-white"
      style={{
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      <div ref={wrapperRef} className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center">
          <div className="inline-block  lg:mb-10  py-3 w-full text-center bg-transparent border-gray-400 rounded-full text-lg text-black bg-white/6 border border-white/6 ">
            Subscribe
          </div>
        </div>

        <header className="text-center lg:mt-5  mt-8 mb-6 px-4">
          <h1 className="mx-auto max-w-4xl mb-5  text-3xl sm:text-lg lg:text-5xl font-extrabold leading-tight">
            Stay ahead and immerse yourself in a world of cutting-edge
            information
          </h1>
          <p className="mt-7 mx-auto max-w-3xl  lg:text-lg lg:mb-10 lg:mt-10 sm:text-xs text-white/70 leading-relaxed">
            By subscribing to Venomee,
            <br /> you'll receive a selection of interesting information
            delivered straight to your inbox.
            <br /> Our updates are designed to keep you informed.
          </p>
        </header>

        <div className="mt-10 flex justify-center px-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-3xl flex flex-col sm:flex-row items-center gap-4"
            aria-label="Subscribe form"
          >
            <div className="relative flex-1 w-full">
              <input
                ref={inputRef}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Example@gmail.com"
                required
                aria-label="Email address"
                className={
                  "w-full h-14 sm:h-12 px-5 rounded-md text-white placeholder:text-white/40 transition-all duration-300 ease-[cubic-bezier(.2,.9,.2,1)] " +
                  "bg-[rgba(255,255,255,0.035)] backdrop-blur-md border border-[rgba(255,255,255,0.06)] " +
                  "shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] focus:shadow-[0_10px_30px_rgba(124,58,237,0.12)] focus:bg-[rgba(255,255,255,0.06)] focus:outline-none"
                }
                style={{
                  WebkitBackdropFilter: "blur(8px)",
                  backdropFilter: "blur(8px)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)" }}
              />
            </div>

            <button
              type="submit"
              className={`h-12 px-6 rounded-full text-sm font-medium transition-all duration-300 ease-[cubic-bezier(.2,.9,.2,1)]
                ${submitted
                  ? "bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-[0_10px_30px_rgba(99,102,241,0.18)] transform scale-[0.99]"
                  : "bg-white text-black shadow-sm hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-500 hover:text-white hover:shadow-[0_12px_40px_rgba(124,58,237,0.14)]"
                }
              `}
              aria-pressed={submitted}
            >
              {submitted ? "Subscribed" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-48 sm:h-64"
        style={{
          background:
            "radial-gradient(closest-side at 50% 0%, rgba(124,58,237,0.16), rgba(99,102,241,0.08) 35%, rgba(0,0,0,0) 70%)",
          transform: "translateY(10%)",
          filter: "blur(28px)",
          opacity: 0.95,
        }}
      />
    </section>
  );
};

export default Subscribe;
