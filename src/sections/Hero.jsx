import GradientSpheres from "../components/GradientSpheres";
import HeroExperience from "../components/HeroExperience";

const Hero = () => {
  return (
    <section
      id="home"
      className="w-screen h-dvh overflow-hidden relative text-black-100"
    >
      <div className="gradient-box w-full h-96 absolute bottom-0 left-0 z-20 pointer-events-none"></div>
      <GradientSpheres
        sphere1Class="gradient-sphere sphere-1"
        sphere2Class="gradient-sphere sphere-2"
      />

      {/* 3D Canvas behind everything */}
      <div className="w-full h-full absolute top-0 left-0">
        <HeroExperience />
      </div>

      {/* Stacked massive headline — covers the screen */}
      <div className="absolute top-20 md:top-28 left-5 md:left-12 lg:left-20 z-30">
        <p className="md:text-2xl text-base mb-3 opacity-90">
          👋 Hi, I&apos;m Preeti
        </p>
        <h1 className="font-bold leading-[0.88] tracking-tight text-[clamp(2.75rem,10vw,11rem)]">
          PREETI
        </h1>
        <h1 className="font-bold leading-[0.88] tracking-tight text-[clamp(2.75rem,10vw,11rem)] -mt-2 md:-mt-4">
          FRONTEND
        </h1>
      </div>

      {/* Bottom row: explore + DEVELOPER */}
      <div className="absolute bottom-8 md:bottom-10 left-5 md:left-12 lg:left-20 right-5 md:right-12 lg:right-20 z-30 flex justify-between items-end gap-4">
        <div className="flex flex-col items-center md:gap-3 gap-1 shrink-0">
          <p className="md:text-sm text-xs uppercase tracking-[0.2em] opacity-70">
            Scroll
          </p>
          <img
            src="/images/arrowdown.svg"
            alt="scroll down"
            className="size-6 animate-bounce"
          />
        </div>
        <div className="flex flex-col items-end">
          <img
            src="/images/shape.svg"
            alt="accent"
            className="md:w-auto w-12 mb-1 opacity-80"
          />
          <h1 className="font-bold leading-[0.88] tracking-tight text-right text-[clamp(2.75rem,10vw,11rem)]">
            DEVELOPER
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
