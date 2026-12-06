
import { useEffect, useRef, useState } from "react";

function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#f8f5ef] px-6 py-24 lg:px-12 lg:py-32"
    >
      <div
        className={`mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-2 transition-all duration-1000 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {/* LEFT CONTENT */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#849078]"></span>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#849078]">
              GET TO KNOW ME
            </p>
          </div>

          <h2 className="font-serif text-5xl leading-tight text-[#303a33] sm:text-6xl">
            A little more
            <br />
            about <span className="italic text-[#a99bcb]">me.</span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#6d6b62]">
            Hello! I'm Payal, an AI & Data Science student
            passionate about technology, creativity and
            building meaningful digital experiences.
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-[#6d6b62]">
            I enjoy exploring frontend development,
            working with React and JavaScript, and
            transforming ideas into clean and engaging
            web experiences. I'm also continuously
            expanding my knowledge of AI, Machine Learning
            and full-stack development.
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-[#6d6b62]">
            I believe in learning by doing, staying curious
            and improving a little every day.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 border-b border-[#849078] pb-2 text-sm font-semibold text-[#303a33] transition-colors hover:text-[#a99bcb]"
          >
            Let's connect <span>↗</span>
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute -right-5 -top-5 h-full w-full rounded-t-[48%] rounded-b-[2rem] border border-[#cfc3dd]"></div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[2rem] bg-[#eee9e1] shadow-[0_12px_35px_rgba(65,55,45,0.12)]">
            <img
              src="/Images/profile.jpeg"
              alt="Payal Warkade"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 rounded-xl border border-[#e5dfd5] bg-white/90 px-5 py-4 shadow-lg">
            <p className="font-serif text-lg text-[#303a33]">
              Always curious.
            </p>
            <p className="text-xs tracking-wide text-[#849078]">
              ALWAYS LEARNING.
            </p>
          </div>
        </div>
      </div>

      {/* HIGHLIGHTS */}
      <div className="mx-auto mt-28 grid max-w-7xl grid-cols-1 gap-8 border-t border-[#ded8ce] pt-10 sm:grid-cols-3">

        <div>
          <p className="font-serif text-2xl text-[#303a33]">
            AI & Data Science
          </p>
          <p className="mt-2 text-sm text-[#849078]">
            My academic foundation
          </p>
        </div>

        <div>
          <p className="font-serif text-2xl text-[#303a33]">
            Frontend Development
          </p>
          <p className="mt-2 text-sm text-[#849078]">
            My creative interest
          </p>
        </div>

        <div>
          <p className="font-serif text-2xl text-[#303a33]">
            Continuous Learning
          </p>
          <p className="mt-2 text-sm text-[#849078]">
            My everyday mindset
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
