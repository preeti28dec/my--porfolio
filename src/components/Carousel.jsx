import { useState } from "react";
import { slides } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const PLACEHOLDER_GRADIENTS = [
  "from-indigo-600 via-purple-600 to-pink-500",
  "from-sky-500 via-blue-600 to-indigo-700",
  "from-fuchsia-600 via-pink-500 to-rose-500",
  "from-emerald-500 via-teal-500 to-cyan-600",
  "from-amber-500 via-orange-500 to-red-500",
  "from-violet-600 via-indigo-500 to-blue-500",
  "from-rose-500 via-pink-500 to-fuchsia-500",
  "from-teal-500 via-cyan-500 to-blue-500",
];

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imgFailed, setImgFailed] = useState({});

  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prevSlide) => (prevSlide - 1 + slides.length) % slides.length
    );
  };

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".slider-item", {
      x: `-${currentSlide * 63}vw`,
      duration: 1,
      ease: "power2.inOut",
    });
  }, [currentSlide]);

  return (
    <div className="relative">
      <div className="w-full relative lg:h-[60vh] md:h-[40vh] h-[60vh]">
        <div className="carousel-gradient-left-box md:w-52 w-16 h-full absolute bottom-0 left-0 z-20"></div>
        <div className="carousel-gradient-right-box md:w-52 w-16 h-full absolute bottom-0 right-0 z-20"></div>
        <div className="absolute w-full -left-[43vw] top-0">
          <div className="flex w-full lg:h-[60vh] md:h-[40vh] h-[60vh] items-center gap-[3vw]">
            {slides.map((slide, index) => (
              <a
                href={slide.href}
                target="_blank"
                rel="noopener noreferrer"
                className="slider-item w-[60vw] h-full flex-none relative group overflow-hidden rounded-2xl"
                key={slide.id}
              >
                {/* Gradient placeholder behind the image */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length]
                  } flex items-center justify-center`}
                >
                  <div className="text-center px-8">
                    <p className="font-bold text-white-50/95 text-5xl md:text-7xl drop-shadow-lg">
                      {slide.title}
                    </p>
                    <p className="text-white-50/80 text-base md:text-2xl mt-2 italic">
                      {slide.sub}
                    </p>
                  </div>
                  <div
                    className="absolute inset-0 opacity-20 mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                </div>
                {!imgFailed[slide.id] && (
                  <img
                    src={slide.img}
                    alt={`${slide.title} — ${slide.sub}`}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [slide.id]: true }))
                    }
                  />
                )}
                <div className="absolute w-full bottom-0 left-0 bg-black-300/90 px-5 py-4 backdrop-blur-sm">
                  <div className="w-full flex justify-between items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <p className="md:text-2xl text-base text-white-50 opacity-60">
                          0{index + 1}.
                        </p>
                        <p className="md:text-2xl text-base text-white-50 font-semibold">
                          {slide.title}
                        </p>
                        <p className="md:text-lg text-sm text-white-50 opacity-70">
                          — {slide.sub}
                        </p>
                      </div>
                      <p className="md:text-sm text-xs text-white-50 opacity-50 mt-1">
                        {slide.role}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {slide.stack.map((s) => (
                          <span
                            key={s}
                            className="text-[10px] md:text-xs text-white-50 opacity-80 border border-white-50/20 rounded-full px-2 py-0.5"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 pt-1">
                      <p className="text-sm hidden md:block text-white-50 opacity-80">
                        Visit Project
                      </p>
                      <img
                        src="/images/arrowupright.svg"
                        alt="arrow"
                        className="md:size-10 size-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 text-white-50 flex justify-end gap-5 md:-translate-x-32 -translate-x-5">
        <div
          onClick={prevSlide}
          className="rounded-full cursor-pointer bg-blue-50 hover:bg-pink-100 active:scale-90 transition-all w-12 h-12 flex-center"
        >
          <img src="/images/CaretLeft.svg" alt="left" className="w-5 h-5" />
        </div>
        <div
          onClick={nextSlide}
          className="rounded-full cursor-pointer bg-blue-50 hover:bg-pink-100 active:scale-90 transition-all w-12 h-12 flex-center"
        >
          <img src="/images/CaretRight.svg" alt="Right" className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

export default Carousel;
