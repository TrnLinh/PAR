"use client";
import {
  BsArrowsFullscreen,
  BsChevronLeft,
  BsChevronRight,
} from "react-icons/bs";

interface SlideNavProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onToggleFullscreen: () => void;
}

export default function SlideNav({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onGoTo,
  onToggleFullscreen,
}: SlideNavProps) {
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 h-1.5 bg-[#E0E0E0] border-b-2 border-[#121212]">
        <div
          className="h-full bg-[#D02020] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-2.5 bg-[#F0F0F0] border-t-4 border-[#121212]">
        <button
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-4 py-1.5 text-base font-bold uppercase tracking-wider
            text-[#121212] border-2 border-[#121212] bg-white shadow-[3px_3px_0px_0px_#121212]
            hover:bg-[#E0E0E0] disabled:opacity-20 disabled:cursor-not-allowed
            active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
            transition-all duration-200"
        >
          <BsChevronLeft size={16} />
          Prev
        </button>

        <div className="flex items-center gap-1.5 max-w-[60vw] overflow-x-auto px-2">
          {Array.from({ length: totalSlides }, (_, i) => (
            <button
              key={i}
              onClick={() => onGoTo(i)}
              className={`shrink-0 transition-all duration-200 ${
                i === currentSlide
                  ? "w-6 h-3 bg-[#121212] border-2 border-[#121212]"
                  : "w-3 h-3 bg-[#E0E0E0] border-2 border-[#121212] hover:bg-[#D0D0D0]"
              }`}
              title={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#121212]/60 font-mono font-bold tabular-nums min-w-14 text-center uppercase">
            {currentSlide + 1}/{totalSlides}
          </span>
          <button
            onClick={onToggleFullscreen}
            className="p-1.5 text-[#121212]/50 hover:text-[#121212] transition-all duration-200"
            title="Toggle fullscreen (F)"
          >
            <BsArrowsFullscreen size={16} />
          </button>
          <button
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            className="flex items-center gap-2 px-4 py-1.5 text-base font-bold uppercase tracking-wider
              text-white bg-[#121212] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#D02020]
              hover:bg-[#2a2a2a] disabled:opacity-20 disabled:cursor-not-allowed
              active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
              transition-all duration-200"
          >
            Next
          <BsChevronRight size={16} />
          </button>
        </div>
      </nav>
    </>
  );
}
