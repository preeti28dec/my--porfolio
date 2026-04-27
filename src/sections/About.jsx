import { useEffect, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import GradientSpheres from "../components/GradientSpheres";
import { Alien } from "../components/models/Alien";
import TitleHeader from "../components/TitleHeader";
import { bentoSocialLinks } from "../constants";

const ROTATING_BUILDS = [
  "AI Agents at NaturNest AI",
  "React & Next.js platforms",
  "Intelligent automation",
  "Full-stack web apps",
];

const About = () => {
  const [buildIdx, setBuildIdx] = useState(0);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(
      () => setBuildIdx((i) => (i + 1) % ROTATING_BUILDS.length),
      2400
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  const localTime = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

  return (
    <section id="about" className="w-screen relative">
      <GradientSpheres
        sphere1Class="about-gradient-sphere about-sphere-1"
        sphere2Class="about-gradient-sphere about-sphere-2"
      />

      <div className="w-full md:my-40 my-20 relative z-10 px-5 md:px-12 lg:px-20">
        <TitleHeader
          title="About Me"
          number="01"
          text="Full Stack Developer · AI Agent Engineer · 4+ Years Experience"
        />
        <div className="md:mt-20 mt-10">
          <div className="grid grid-cols-12 md:grid-rows-12 gap-5">
            <div className="md:col-span-7 col-span-12 row-span-5">
              <div className="card-light rounded-2xl p-7 w-full h-full">
                <div>
                  <img
                    src="/images/flower.svg"
                    alt="flower"
                    className="md:w-32 w-16 flower"
                  />
                </div>
                <div className="mt-5">
                  <h1 className="text-blue-50 md:text-5xl text-3xl">
                    PREETI
                  </h1>
                  <p className="md:text-2xl mt-2">
                    I&apos;m a Full Stack Developer and AI Agent Engineer with
                    4+ years of experience building scalable web applications
                    and intelligent automation systems. I specialize in
                    React.js, Next.js, and Node.js, and I&apos;ve shipped
                    production platforms across healthcare, business
                    management, and smart-infrastructure domains. I love
                    turning complex requirements into clean, efficient,
                    user-friendly interfaces with a strong focus on
                    performance and UX.
                  </p>
                </div>
              </div>
            </div>
            <div className="md:col-span-5 col-span-12 row-span-5">
              <div className="bg-[#C8D751] hover:cursor-grab rounded-2xl w-full md:h-full h-60">
                <div className="w-full h-full">
                  <Canvas>
                    <ambientLight />
                    <OrbitControls enableZoom={false} />
                    <Alien
                      scale={2}
                      position={[0, -5.5, 0]}
                      rotation={[0, -0.5, 0]}
                    />
                  </Canvas>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 col-span-12 row-span-3">
              <div className="card-light rounded-2xl p-7 w-full h-full">
                <div className="flex flex-col h-full justify-center gap-2">
                  <h1 className="gradient-title md:text-3xl text-2xl font-medium">
                    Full Stack Development
                  </h1>
                  <p className="md:text-2xl max-w-96">
                    React, Next.js, Node.js, MongoDB & MySQL — production
                    apps engineered for speed and scalability.
                  </p>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 col-span-12 row-span-3">
              <div className="card-light rounded-2xl p-7 w-full h-full">
                <div className="flex flex-col h-full justify-center gap-2">
                  <h1 className="gradient-title md:text-3xl text-2xl font-medium">
                    AI Agent Engineering
                  </h1>
                  <p className="md:text-2xl max-w-96">
                    Building intelligent automation and agentic workflows for
                    real-world business systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Dynamic "Currently Building" card */}
            <div className="md:col-span-4 col-span-12 row-span-4">
              <div className="card-light rounded-2xl p-7 w-full h-full relative overflow-hidden">
                <div className="flex flex-col justify-between h-full gap-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-black-100/60">
                      Live · {localTime} IST
                    </p>
                  </div>

                  <div>
                    <p className="text-black-100/55 md:text-lg mb-2">
                      Currently building
                    </p>
                    <h2
                      key={buildIdx}
                      className="gradient-title md:text-4xl text-2xl font-bold leading-tight animate-[fadeIn_0.5s_ease]"
                    >
                      {ROTATING_BUILDS[buildIdx]}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {ROTATING_BUILDS.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1 rounded-full transition-all duration-500 ${
                          i === buildIdx
                            ? "w-8 bg-blue-50"
                            : "w-2 bg-black-100/15"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {bentoSocialLinks.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.href.startsWith("mailto:") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="md:col-span-4 col-span-12 row-span-2 block"
              >
                <div className="card-light rounded-2xl p-7 w-full h-full group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex justify-between items-center h-full">
                    <div className="flex items-center md:gap-5">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="md:size-10 size-8 icon-dark"
                      />
                      <h1 className="gradient-title md:text-3xl text-xl md:m-0 ms-5 font-medium">
                        {item.name}
                      </h1>
                    </div>
                    <div className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform">
                      <img
                        src="/images/arrowupright.svg"
                        alt="arrow-up"
                        className="md:scale-100 scale-50 icon-dark"
                      />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
