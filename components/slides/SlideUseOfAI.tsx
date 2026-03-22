"use client";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/presentation/AnimatedReveal";

const questions = [
  {
    number: "01",
    text: "What AI tools did you use and how did you use them?",
    color: "#1040C0",
  },
  {
    number: "02",
    text: "What challenges did you face while using these tools?",
    color: "#D02020",
  },
  {
    number: "03",
    text: "What is something you could not have done easily without the AI tool? Where did the AI tools help you the most?",
    color: "#F0C020",
  },
];

export default function SlideUseOfAI() {
  return (
    <SlideContainer>
      <div className="flex flex-col gap-8 max-w-5xl w-full">
        <AnimatedReveal>
          <h2 className="text-6xl font-black uppercase tracking-tighter">
            Use of AI
          </h2>
        </AnimatedReveal>

        <StaggerContainer
          className="flex flex-col gap-5"
          staggerDelay={0.2}
          baseDelay={0.3}
        >
          {questions.map((q) => (
            <StaggerItem key={q.number}>
              <div className="flex items-start gap-5 p-5 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212]">
                <span
                  className="text-3xl font-black shrink-0 leading-none mt-1"
                  style={{ color: q.color }}
                >
                  {q.number}
                </span>
                <p className="text-xl font-bold text-[#121212] leading-snug">
                  {q.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SlideContainer>
  );
}
