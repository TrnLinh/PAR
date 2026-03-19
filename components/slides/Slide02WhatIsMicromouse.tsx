"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import { StaggerContainer, StaggerItem } from "@/components/presentation/AnimatedReveal";
import { BsGrid3X3Gap } from "react-icons/bs";
import { FaRobot, FaBolt } from "react-icons/fa6";
import { BiTargetLock } from "react-icons/bi";

const DECORATORS = ["bg-[#D02020]", "bg-[#1040C0]", "bg-[#F0C020]", "bg-[#D02020]"];
const DECORATOR_SHAPES = ["rounded-full", "", "rounded-full", ""];

export default function Slide02WhatIsMicromouse() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center text-center gap-10 max-w-6xl w-full">
        <AnimatedReveal>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">
            What is <span className="text-[#1040C0]">Micromouse</span>?
          </h2>
        </AnimatedReveal>

        <AnimatedReveal delay={0.2}>
          <p className="text-xl md:text-2xl text-[#121212]/60 max-w-3xl font-medium">
            An international robotics competition since the late 1970s where a fully autonomous robot solves a maze in the shortest possible time
          </p>
        </AnimatedReveal>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-5 w-full mt-4" staggerDelay={0.15} baseDelay={0.4}>
          {[
            { icon: <BsGrid3X3Gap size={28} />, title: "16 × 16 maze", desc: "9 × 9 cm cells, up to 32 × 32", color: "#1040C0" },
            { icon: <FaRobot size={28} />, title: "Fully autonomous", desc: "Explore, map & find shortest path", color: "#D02020" },
            { icon: <BiTargetLock size={28} />, title: "Reach the center", desc: "Navigate from corner to goal", color: "#F0C020" },
            { icon: <FaBolt size={28} />, title: "Fast run", desc: "Max speed on solved path, no speed limit", color: "#1040C0" },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <div className="relative flex flex-col items-center gap-4 p-6 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] h-full hover:-translate-y-1 transition-all duration-200">
                <div className={`absolute top-2 right-2 w-2 h-2 ${DECORATORS[i]} ${DECORATOR_SHAPES[i]}`} />
                <div className="w-12 h-12 border-2 border-[#121212] flex items-center justify-center" style={{ color: item.color }}>
                  {item.icon}
                </div>
                <p className="text-lg font-bold uppercase">{item.title}</p>
                <p className="text-sm text-[#121212]/50 font-medium">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SlideContainer>
  );
}
