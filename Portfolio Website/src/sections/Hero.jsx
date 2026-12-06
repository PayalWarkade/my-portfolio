
function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[90vh] overflow-hidden bg-[#f8f5ef]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#d9c9e8]/30 blur-[120px]" />

      {/* Main grid container */}
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 py-20 md:grid-cols-2 lg:px-12 lg:py-24">

        {/* LEFT SIDE */}
        <div className="relative z-10 animate-[fadeInUp_0.8s_ease-out_both]">

          {/* Introduction label */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#849078]"> </span>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#849078]">
              AI & DATA SCIENCE STUDENT
            </p>
          </div>

          {/* Name */}
          <h1 className="font-serif text-5xl leading-[1.1] tracking-tight text-[#303a33] sm:text-6xl lg:text-7xl">
            Payal
            <br />
            Warkade<span className="text-[#a99bcb]">.</span>
          </h1>

          {/* Main headline */}
          <h2 className="mt-6 max-w-xl font-serif text-3xl leading-snug text-[#849078] sm:text-4xl lg:text-5xl">
            Crafting digital experiences with{" "}
            <span className="italic text-[#a99bcb]">
              Frontend Development.
            </span>
          </h2>

          {/* Introduction paragraph */}
          <p className="mt-6 max-w-lg text-base leading-8 text-[#6d6b62] sm:text-lg">
            I'm an AI & Data Science student passionate about
            frontend development and creating beautiful,
            responsive web experiences. I enjoy working with
            React and JavaScript while expanding my skills
            towards full-stack development.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">

            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[#303a33] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#849078]"
            >
              Explore My Work
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#d8d1c7] px-7 py-4 text-sm font-medium text-[#51483f] transition-all duration-300 hover:border-[#a99bcb] hover:text-[#8c7baa]"
            >
              Let's Connect
            </a>

          </div>

          {/* Status indicator */}
          <div className="mt-10 flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#849078] opacity-50"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#849078]"></span>
            </span>

            <p className="text-xs tracking-wide text-[#77746b]">
              Always learning · Always building · Always exploring
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative mx-auto w-full max-w-[460px] animate-[float_5s_ease-in-out_infinite]">
 
          {/* Main visual frame */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[2rem] border border-[#e5dfd5] bg-[#eee9e1] shadow-[0_20px_60px_rgba(65,55,45,0.08)]">
                {/* Profile Photograph */}
<div className="h-full w-full overflow-hidden">
  <img
    src="/Images/profile.jpeg"
    alt="Payal Warkade"
    className="h-full w-full object-cover object-top brightness-[0.97] contrast-110 saturate-110 shadow-[0_1px_5px_rgba(65,55,45,0.12)]"
    />
</div>


                {/* Inner glow */}
                <div className="absolute inset-5 rounded-full bg-gradient-to-tr from-[#eee9e1]/20 to-white/50 blur-xl"></div>

                {/* Center */}
                <div className="relative h-32 w-32 rounded-full border border-white/50 bg-white/20 shadow-inner backdrop-blur-xl"></div>

              </div>
              <div className="absolute -left-5 top-12 flex items-center gap-2 rounded-xl border border-white/80 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-xl">
  <span className="h-2.5 w-2.5 rounded-full bg-[#e58b65]"></span>
  <span className="text-sm font-semibold text-[#51483f]">HTML5</span>
</div>


  <div className="absolute bottom-5 -left-1 flex items-center gap-2 rounded-xl border border-white/80 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-xl">
  <span className="h-2.5 w-2.5 rounded-full bg-[#c53b65]"></span>
  <span className="text-sm font-semibold text-[#51483f]">JavaScript</span>
</div>

            </div>

            {/* Frontend technology badges */}
            


{/* Floating frontend skill badges */}





<div className="absolute right-4 top-60 flex items-center gap-2 rounded-xl border border-white/80 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-xl">
  <span className="h-2.5 w-2.5 rounded-full bg-[#a99bcb]"></span>
  <span className="text-sm font-semibold text-[#51483f]">CSS3</span>
</div>


<div className="absolute bottom-45 right-5 flex items-center gap-2 rounded-xl border border-white/80 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-xl">
  <span className="h-2.5 w-2.5 rounded-full bg-[#35526f]"></span>
  <span className="text-sm font-semibold text-[#51483f]">React.js</span>
</div>




          </div>

          {/* Visual caption */}
          <div className="mt-5 flex items-center justify-between px-2">
            <p className="text-xs font-medium tracking-[0.18em] text-[#849078]">
              DESIGN · DEVELOP · CREATE
            </p>

            <p className="text-xs text-[#8b877d]">
              FRONTEND / 001
            </p>
          </div>

    </section>
  );
}

export default Hero;
