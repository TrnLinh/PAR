"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import { StaggerContainer, StaggerItem } from "@/components/presentation/AnimatedReveal";
import {
  FaArrowRotateRight,
  FaExclamation,
  FaNotEqual,
  FaQuestion,
} from "react-icons/fa6";

const challenges = [
  { text: "The robot does not know the maze at first", icon: <FaQuestion size={22} /> },
  { text: "It must discover walls while moving", icon: <FaExclamation size={22} /> },
  { text: "Shortest path \u2260 fastest path", icon: <FaNotEqual size={20} /> },
  { text: "Turns cost time", icon: <FaArrowRotateRight size={20} /> },
];

const COLORS = ["#D02020", "#1040C0", "#F0C020", "#D02020"];

export default function Slide03WhyHard() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center text-center gap-10 max-w-5xl">
        <AnimatedReveal>
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">
            Why is this <span className="text-[#D02020]">hard</span>?
          </h2>
        </AnimatedReveal>

        <StaggerContainer className="flex flex-col gap-4 w-full mt-4" staggerDelay={0.2} baseDelay={0.3}>
          {challenges.map((c, i) => (
            <StaggerItem key={i} direction="left">
              <div className="flex items-center gap-6 p-5 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] text-left hover:-translate-y-1 transition-all duration-200">
                <div
                  className="shrink-0 w-12 h-12 flex items-center justify-center text-white border-2 border-[#121212]"
                  style={{ backgroundColor: COLORS[i] }}
                >
                  {c.icon}
                </div>
                <p className="text-xl md:text-2xl font-bold">{c.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SlideContainer>
  );
}
