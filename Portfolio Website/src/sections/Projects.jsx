
import { useState } from "react";

const ideas = [
  {
    number: "01",
    title: "Creative Experiments",
    description:
      "Exploring ideas, experimenting with code and creating something meaningful.",
    tag: "Frontend Development",
    icon: "✳",
    color: "bg-[#e9e3d8]",
    accent: "text-[#849078]",
  },
  {
    number: "02",
    title: "Something New",
    description:
      "Discovering new technologies and finding creative ways to bring ideas to life.",
    tag: "Learning & Exploring",
    icon: "✧",
    color: "bg-[#e9e1ef]",
    accent: "text-[#a99bcb]",
  },
];

function Projects() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#f8f5ef] px-6 py-24 sm:px-10 lg:px-20"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 top-20 h-64 w-64 rounded-full bg-[#d9c9e8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-[#849078]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-[#849078]">
            03 — MY CREATIVE SPACE
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#303a33] sm:text-5xl lg:text-6xl">
            Ideas deserve
            <br />
            to be <span className="italic text-[#a99bcb]">built.</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#77736b] sm:text-base">
            Every great project begins with a little curiosity.
            I'm currently exploring, learning and preparing to
            turn my ideas into meaningful digital experiences.
          </p>
        </div>

        {/* Featured showcase */}
        <div className="group relative mb-8 overflow-hidden rounded-[2rem] border border-[#e7e0d5] bg-[#fffdf9] p-5 shadow-[0_10px_40px_rgba(65,55,45,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(65,55,45,0.10)] sm:p-8 lg:p-10">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Left content */}
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce2d6] bg-[#f0f2eb] px-4 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#849078]" />
                <span className="text-xs font-medium tracking-wide text-[#66745f]">
                  CURRENTLY IN THE MAKING
                </span>
              </div>

              <p className="mb-3 text-xs tracking-[0.2em] text-[#a99bcb]">
                FEATURED SPACE / 01
              </p>

              <h3 className="font-serif text-3xl leading-tight text-[#303a33] sm:text-4xl">
                My next big
                <br />
                <span className="italic text-[#849078]">idea starts here.</span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#77736b]">
                I'm building my foundation as a developer,
                exploring new tools and working towards
                creating applications that make a difference.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["React", "JavaScript", "Creative Thinking"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#f3efe8] px-4 py-2 text-xs text-[#6d6b62]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3 text-sm font-medium text-[#849078]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf0e8] transition-transform duration-300 group-hover:translate-x-2">
                  ↗
                </span>
                <span>More exciting work coming soon</span>
              </div>
            </div>

            {/* Right visual */}
            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#eee9e1] sm:min-h-[340px]">

              <div className="absolute left-8 top-8 h-24 w-24 rounded-full border border-[#c9c0b2]/60" />
              <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full border border-[#c9c0b2]/60" />

              <div className="absolute right-10 top-10 rotate-12 text-4xl text-[#a99bcb] transition-transform duration-500 group-hover:rotate-45">
                ✳
              </div>

              <div className="absolute bottom-10 left-10 -rotate-12 text-4xl text-[#849078] transition-transform duration-500 group-hover:rotate-12">
                ✧
              </div>

              <div className="relative flex h-48 w-48 items-center justify-center rounded-[2.5rem] border border-white/70 bg-white/50 shadow-[0_15px_40px_rgba(65,55,45,0.08)] backdrop-blur-sm transition-transform duration-500 group-hover:scale-105 sm:h-56 sm:w-56">
                <div className="absolute inset-4 rounded-[2rem] border border-[#d9c9e8]/70" />

                <div className="text-center">
                  <div className="mb-3 text-5xl text-[#849078]">{"{"} ✦ {"}"}</div>
                  <p className="font-serif text-xl text-[#303a33]">
                    Create.
                  </p>
                  <p className="font-serif text-xl italic text-[#a99bcb]">
                    Explore.
                  </p>
                  <p className="font-serif text-xl text-[#303a33]">
                    Repeat.
                  </p>
                </div>
              </div>

              <div className="absolute bottom-5 right-5 rounded-full bg-[#fffdf9] px-4 py-2 text-xs text-[#849078] shadow-sm">
                ✦ Stay curious
              </div>
            </div>
          </div>
        </div>

        {/* Smaller interactive cards */}
        <div className="grid gap-5 sm:grid-cols-2">
          {ideas.map((idea, index) => (
            <div
              key={idea.number}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              className="group relative overflow-hidden rounded-[1.7rem] border border-[#e7e0d5] bg-[#fffdf9] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(65,55,45,0.09)] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.2em] text-[#aaa397]">
                  {idea.number} / EXPLORATION
                </span>
                <span className="text-2xl text-[#a99bcb] transition-transform duration-500 group-hover:rotate-45">
                  ↗
                </span>
              </div>

              <div className={`my-7 flex h-20 w-20 items-center justify-center rounded-2xl ${idea.color} transition-transform duration-500 group-hover:scale-110`}>
                <span className={`text-4xl ${idea.accent}`}>
                  {idea.icon}
                </span>
              </div>

              <h3 className="font-serif text-2xl text-[#303a33]">
                {idea.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#77736b]">
                {idea.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#eee9e1] pt-5">
                <span className="text-xs text-[#849078]">
                  {idea.tag}
                </span>
                <span className={`text-xs transition-all duration-300 ${activeCard === index ? "translate-x-1 text-[#a99bcb]" : "text-[#aaa397]"}`}>
                  Exploring ✦
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-14 flex flex-col items-center justify-center gap-3 text-center">
          <div className="h-px w-16 bg-[#d9c9e8]" />
          <p className="font-serif text-lg italic text-[#849078]">
            Good things take time. More projects are on their way.
          </p>
          <span className="text-xl text-[#a99bcb]">✳</span>
        </div>

      </div>
    </section>
  );
}

export default Projects;
