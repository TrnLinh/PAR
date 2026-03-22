import Slide01Title from "@/components/slides/Slide01Title";
import Slide02WhatIsMicromouse from "@/components/slides/Slide02WhatIsMicromouse";
import Slide03WhyHard from "@/components/slides/Slide03WhyHard";
import Slide04TwoPhases from "@/components/slides/Slide04TwoPhases";
import Slide05FloodFillOverview from "@/components/slides/Slide05FloodFillOverview";
import Slide06FloodFillHow from "@/components/slides/Slide06FloodFillHow";
import Slide07FloodFillDemo from "@/components/slides/Slide07FloodFillDemo";
import Slide08FloodFillStrengths from "@/components/slides/Slide08FloodFillStrengths";
import Slide09FloodFillWeaknesses from "@/components/slides/Slide09FloodFillWeaknesses";
import Slide10DijkstraOverview from "@/components/slides/Slide10DijkstraOverview";
import Slide11DijkstraHow from "@/components/slides/Slide11DijkstraHow";
import Slide12DijkstraDemo from "@/components/slides/Slide12DijkstraDemo";
import Slide13DijkstraStrengths from "@/components/slides/Slide13DijkstraStrengths";
import Slide14DijkstraWeaknesses from "@/components/slides/Slide14DijkstraWeaknesses";
import Slide15Comparison from "@/components/slides/Slide15Comparison";
import Slide16Race from "@/components/slides/Slide16Race";
import Slide17KeyInsight from "@/components/slides/Slide17KeyInsight";
import Slide18WhyPARMatters from "@/components/slides/Slide18WhyPARMatters";
import Slide19WhyRelevantToPAR from "@/components/slides/Slide19WhyRelevantToPAR";
import Slide20EvaluationMicromouse from "@/components/slides/Slide20EvaluationMicromouse";
import Slide21EvaluationAlgorithms from "@/components/slides/Slide21EvaluationAlgorithms";
import Slide18Research from "@/components/slides/Slide18Research";
import SlideUseOfAI from "@/components/slides/SlideUseOfAI";
import Slide20Conclusion from "@/components/slides/Slide20Conclusion";

const slides = [
  Slide01Title,
  Slide02WhatIsMicromouse,
  Slide03WhyHard,
  Slide04TwoPhases,
  Slide05FloodFillOverview,
  Slide06FloodFillHow,
  Slide07FloodFillDemo,
  Slide08FloodFillStrengths,
  Slide09FloodFillWeaknesses,
  Slide10DijkstraOverview,
  Slide11DijkstraHow,
  Slide12DijkstraDemo,
  Slide13DijkstraStrengths,
  Slide14DijkstraWeaknesses,
  Slide15Comparison,
  Slide16Race,
  Slide17KeyInsight,
  Slide18WhyPARMatters,
  Slide19WhyRelevantToPAR,
  Slide20EvaluationMicromouse,
  Slide21EvaluationAlgorithms,
  Slide18Research,
  SlideUseOfAI,
  Slide20Conclusion,
];

export default function ExportPage() {
  return (
    <>
      <style>{`
        :root {
          --export-scale: 1;
          --export-page-width: 16in;
          --export-page-height: 9in;
        }

        @page {
          size: var(--export-page-width) var(--export-page-height);
          margin: 0;
        }

        html,
        body {
          background: #ffffff !important;
        }

        body {
          overflow: auto !important;
        }

        .export-root {
          background: #ffffff;
        }

        .export-page {
          width: var(--export-page-width);
          height: var(--export-page-height);
          margin: 0 auto;
          overflow: hidden;
          break-after: page;
          page-break-after: always;
          background: #f0f0f0;
          position: relative;
        }

        .export-slide-frame {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .export-slide-scale {
          width: calc(100% / var(--export-scale));
          height: calc(100% / var(--export-scale));
          transform: scale(var(--export-scale));
          transform-origin: center center;
          display: flex;
          align-items: stretch;
          justify-content: stretch;
        }

        .export-slide-scale > * {
          width: 100%;
          height: 100%;
        }

        .export-page .slide-container {
          width: 100%;
          height: 100%;
          min-height: 0;
          padding: 1.25rem 1.75rem !important;
        }

        @media screen {
          :root {
            --screen-page-width: min(
              calc(100vw - 32px),
              calc((100vh - 48px) * 16 / 9),
              var(--export-page-width)
            );
          }

          .export-root {
            display: flex;
            min-height: 100vh;
            flex-direction: column;
            gap: 24px;
            align-items: center;
            padding: 24px 0;
            background: #d8d8d8;
          }

          .export-page {
            width: var(--screen-page-width);
            height: calc(var(--screen-page-width) * 9 / 16);
            flex: 0 0 auto;
            box-shadow: 0 10px 32px rgba(18, 18, 18, 0.18);
          }
        }

        @media print {
          .export-root {
            display: block;
          }

          .export-page {
            width: var(--export-page-width);
            height: var(--export-page-height);
          }

          /* Force desktop grid layouts — Tailwind breakpoints fail in print
             because the viewport width collapses to the paper width. */
          .export-page .grid-cols-1.xl\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .export-page .grid-cols-1.xl\\:grid-cols-\\[1\\.08fr_0\\.92fr\\] {
            grid-template-columns: 1.08fr 0.92fr !important;
          }
          .export-page .grid-cols-1.xl\\:grid-cols-\\[0\\.95fr_1\\.05fr\\] {
            grid-template-columns: 0.95fr 1.05fr !important;
          }
          .export-page .lg\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .export-page .lg\\:grid-cols-\\[minmax\\(0\\,1\\.35fr\\)_minmax\\(280px\\,0\\.7fr\\)\\] {
            grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.7fr) !important;
          }
          .export-page .sm\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .export-page .lg\\:text-8xl {
            font-size: 6rem !important;
            line-height: 1 !important;
          }
          .export-page .xl\\:text-4xl {
            font-size: 2.25rem !important;
            line-height: 2.5rem !important;
          }
          .export-page .xl\\:text-lg {
            font-size: 1.125rem !important;
            line-height: 1.75rem !important;
          }
          .export-page .hidden.lg\\:block {
            display: block !important;
          }
        }

        .export-page:last-child {
          break-after: auto;
          page-break-after: auto;
        }
      `}</style>

      <main className='export-root'>
        {slides.map((SlideComponent, index) => (
          <section
            key={index}
            className='export-page'
            aria-label={`Slide ${index + 1}`}
          >
            <div className='export-slide-frame'>
              <div className='export-slide-scale'>
                <SlideComponent />
              </div>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
