import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#f8f5ef] px-6 py-24 sm:px-10 lg:px-20"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-[#d9c9e8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-[#849078]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-[#849078]">
            04 — GET IN TOUCH
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#303a33] sm:text-5xl lg:text-6xl">
            Let's connect &
            <br />
            create something{" "}
            <span className="italic text-[#a99bcb]">meaningful.</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#77736b] sm:text-base">
            Have an opportunity, an idea, or just want to connect?
            I'd love to hear from you. Let's start a conversation!
          </p>
        </div>

        {/* Main layout */}
        <div className="grid gap-8 lg:grid-cols-5">

          {/* Contact information */}
          <div className="flex flex-col gap-5 lg:col-span-2">

            <div className="rounded-[1.7rem] bg-[#e9e3d8] p-7 transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 text-2xl">
                ✉
              </div>

              <p className="text-xs tracking-widest text-[#849078]">
                EMAIL ME
              </p>

              <h3 className="mt-2 font-serif text-2xl text-[#303a33]">
                Let's talk
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#77736b]">
                Feel free to reach out for opportunities,
                collaborations or just a friendly hello.
              </p>

              <a
                href="mailto:YOUR_EMAIL@example.com"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#66745f] hover:gap-4 transition-all"
              >
                Send an email ↗
              </a>
            </div>

            <div className="rounded-[1.7rem] bg-[#e8e0ed] p-7 transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 text-2xl">
                ↗
              </div>

              <p className="text-xs tracking-widest text-[#8e7eaa]">
                LET'S CONNECT
              </p>

              <h3 className="mt-2 font-serif text-2xl text-[#303a33]">
                Find me online
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#77736b]">
                Connect with me and follow my learning
                and development journey.
              </p>

              <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium text-[#76678f]">
                <a
                  href="https://www.linkedin.com/in/payal-warkade-b83366347/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://github.com/PayalWarkade"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

          </div>

          {/* Contact form */}
          <div className="rounded-[1.7rem] border border-[#e7e0d5] bg-[#fffdf9] p-6 shadow-[0_10px_40px_rgba(65,55,45,0.04)] sm:p-9 lg:col-span-3">

            <div className="mb-8">
              <p className="text-xs tracking-[0.25em] text-[#a99bcb]">
                HAVE SOMETHING IN MIND?
              </p>

              <h3 className="mt-3 font-serif text-3xl text-[#303a33]">
                Send me a message.
              </h3>

              <p className="mt-2 text-sm text-[#77736b]">
                Fill in the details below and let's get connected.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="mb-2 block text-sm text-[#55564e]">
                  Your name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-[#e7e0d5] bg-[#f8f5ef]/60 px-4 py-3 text-sm text-[#303a33] outline-none transition-all focus:border-[#a99bcb] focus:ring-2 focus:ring-[#a99bcb]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#55564e]">
                  Your email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-[#e7e0d5] bg-[#f8f5ef]/60 px-4 py-3 text-sm text-[#303a33] outline-none transition-all focus:border-[#a99bcb] focus:ring-2 focus:ring-[#a99bcb]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#55564e]">
                  Your message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me what's on your mind..."
                  rows="5"
                  required
                  className="w-full resize-none rounded-xl border border-[#e7e0d5] bg-[#f8f5ef]/60 px-4 py-3 text-sm text-[#303a33] outline-none transition-all focus:border-[#a99bcb] focus:ring-2 focus:ring-[#a99bcb]/20"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#303a33] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#849078] hover:shadow-lg sm:w-auto"
              >
                Send Message
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </button>

            </form>
          </div>
        </div>

        {/* Bottom message */}
        <div className="mt-16 text-center">
          <p className="font-serif text-lg italic text-[#849078]">
            Every great connection starts with a hello.
          </p>
          <p className="mt-2 text-xl text-[#a99bcb]">✳</p>
        </div>

      </div>
    </section>
  );
}

export default Contact;


    

