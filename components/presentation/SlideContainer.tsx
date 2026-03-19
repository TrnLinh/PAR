"use client";
import { ReactNode } from "react";

interface SlideContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function SlideContainer({
  children,
  className = "",
  id,
}: SlideContainerProps) {
  return (
    <section
      id={id}
      className={`slide-container ${className}`}
    >
      {children}
    </section>
  );
}
