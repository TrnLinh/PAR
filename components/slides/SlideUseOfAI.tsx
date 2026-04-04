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
    question: "What AI tools did you use and how did you use them?",
    answer:
      "ChatGPT Deep Search for researching the topic. Claude Opus 4.6 for building the presentation slides and implementing the algorithms.",
    color: "#1040C0",
  },
  {
    number: "02",
    question:
      "What is something you could not have done easily without the AI tool? Where did the AI tools help you the most?",
    answer:
      "AI made research significantly faster, made information summary much quicker, and made slide implementation far less tedious.",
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
              <div className="flex items-start gap-5 p-6 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212]">
                <span
                  className="text-3xl font-black shrink-0 leading-none mt-1"
                  style={{ color: q.color }}
                >
                  {q.number}
                </span>
                <div className="flex flex-col gap-3">
                  <p className="text-xl font-bold text-[#121212] leading-snug">
                    {q.question}
                  </p>
                  <p className="text-lg text-[#121212]/70 leading-relaxed">
                    {q.answer}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SlideContainer>
  );
}
