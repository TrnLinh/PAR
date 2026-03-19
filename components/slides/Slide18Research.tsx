"use client";
import { useState } from "react";
import SlideContainer from "@/components/presentation/SlideContainer";
import AnimatedReveal from "@/components/presentation/AnimatedReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/presentation/AnimatedReveal";
import { motion, AnimatePresence } from "framer-motion";

const mainRefs = [
  {
    id: 1,
    title: "Maze Solving Algorithms for Micro Mouse",
    source: "IEEE, 2008",
    url: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=4725791&tag=1",
  },
  {
    id: 2,
    title:
      "Application of Odometry and Dijkstra Algorithm as Navigation and Shortest Path Determination System of Warehouse Mobile Robot",
    source: "Journal of Robotics and Control, 2023",
    url: "https://journal.umy.ac.id/index.php/jrc/article/view/18489/8427",
  },
  {
    id: 3,
    title:
      "Quantitative Comparison of Flood Fill and Modified Flood Fill Algorithms",
    source: "IJCTE, 2013",
    url: "https://www.ijcte.org/papers/738-T012.pdf",
  },
  {
    id: 4,
    title: "Modified Dijkstra Algorithm for ROS-Based Autonomous Mobile Robots",
    source: "IEEE, 2010",
    url: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=5656597",
  },
];

const subRefs = [
  {
    id: 5,
    title: "New Technology Foundation — Micromouse Competition",
    source: "NTF Japan",
    url: "https://www.ntf.or.jp/?page_id=92",
  },
  {
    id: 6,
    title: "Introduction to Algorithms — Shortest Paths (p. 679)",
    source: "Cormen et al., MIT Press",
    url: "https://www.cs.mcgill.ca/~akroit/math/compsci/Cormen%20Introduction%20to%20Algorithms.pdf",
  },
  {
    id: 7,
    title:
      "Algorithmic Pathfinding: Comparing Dijkstra's and A* in Complex Grid Environment",
    source: "IJERD, 2024",
    url: "https://ijerd.com/paper/vol20-issue8/20087079.pdf",
  },
];

const DECORATORS = [
  "rounded-full bg-[#1040C0]",
  "bg-[#F0C020]",
  "rounded-full bg-[#D02020]",
  "bg-[#1040C0]",
];

export default function Slide18Research() {
  const [showMore, setShowMore] = useState(false);

  return (
    <SlideContainer>
      <div className='flex flex-col items-center gap-6 max-w-5xl w-full'>
        <AnimatedReveal>
          <h2 className='text-5xl md:text-6xl font-black uppercase tracking-tighter text-center'>
            References
          </h2>
        </AnimatedReveal>

        <StaggerContainer
          className='grid grid-cols-1 md:grid-cols-2 gap-4 w-full'
          staggerDelay={0.15}
          baseDelay={0.3}
        >
          {mainRefs.map((ref, i) => (
            <StaggerItem key={ref.id}>
              <a
                href={ref.url}
                target='_blank'
                rel='noopener noreferrer'
                className='relative p-5 bg-white border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] h-full flex flex-col gap-3 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#121212] transition-all duration-200 cursor-pointer group no-underline'
              >
                <div
                  className={`absolute top-2 right-2 w-2 h-2 ${DECORATORS[i]}`}
                />
                <div className='flex items-start gap-3'>
                  <span className='text-xs font-black text-white bg-[#121212] px-2 py-1 shrink-0'>
                    [{ref.id}]
                  </span>
                  <h3 className='text-base font-bold text-[#121212] leading-snug'>
                    {ref.title}
                  </h3>
                </div>
                <p className='text-sm text-[#121212]/40 mt-auto font-bold uppercase tracking-wider'>
                  {ref.source}
                </p>
                <div className='absolute bottom-2 right-3 text-[#121212]/20 group-hover:text-[#1040C0] transition-colors'>
                  <svg
                    width='16'
                    height='16'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='3'
                    strokeLinecap='square'
                  >
                    <path d='M7 17L17 7M17 7H7M17 7V17' />
                  </svg>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedReveal delay={0.9}>
          <button
            onClick={() => setShowMore(!showMore)}
            className='flex items-center gap-2 px-5 py-2.5 bg-[#121212] text-white font-black uppercase text-sm tracking-wider border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]/30 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#121212]/30 active:translate-y-0 active:shadow-none transition-all duration-150 cursor-pointer'
          >
            {showMore ? "Show less" : "+ 3 more"}
            <motion.svg
              animate={{ rotate: showMore ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              width='14'
              height='14'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='3'
              strokeLinecap='square'
            >
              <path d='M6 9L12 15L18 9' />
            </motion.svg>
          </button>
        </AnimatedReveal>

        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className='w-full overflow-hidden'
            >
              <div className='flex flex-col gap-3 w-full'>
                {subRefs.map((ref, i) => (
                  <motion.div
                    key={ref.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.25 }}
                  >
                    <a
                      href={ref.url}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='flex items-center gap-4 p-4 bg-white/60 border-3 border-[#121212]/20 hover:border-[#121212] hover:shadow-[4px_4px_0px_0px_#121212] transition-all duration-200 cursor-pointer group no-underline'
                    >
                      <span className='text-xs font-black text-[#121212]/40 group-hover:text-[#121212] bg-[#121212]/10 px-2 py-1 shrink-0 transition-colors'>
                        [{ref.id}]
                      </span>
                      <div className='flex flex-col gap-0.5 min-w-0'>
                        <h3 className='text-sm font-bold text-[#121212] leading-snug truncate'>
                          {ref.title}
                        </h3>
                        <p className='text-xs text-[#121212]/30 font-bold uppercase tracking-wider'>
                          {ref.source}
                        </p>
                      </div>
                      <div className='ml-auto text-[#121212]/10 group-hover:text-[#1040C0] transition-colors shrink-0'>
                        <svg
                          width='14'
                          height='14'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='3'
                          strokeLinecap='square'
                        >
                          <path d='M7 17L17 7M17 7H7M17 7V17' />
                        </svg>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SlideContainer>
  );
}
