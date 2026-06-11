// ============================================================
// AI RulePay - Custom Hooks
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";

/** Animated counter hook */
export function useAnimatedValue(target: number, duration = 1000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = value;
    const diff = target - start;
    if (diff === 0) return;

    let frame = 0;
    const totalFrames = Math.round(duration / 16);
    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(start + diff * eased));
      if (frame >= totalFrames) clearInterval(interval);
    }, 16);

    return () => clearInterval(interval);
  }, [target, duration]);

  return value;
}

/** Step-by-step flow hook */
export function useStepFlow(totalSteps: number, interval = 2000, autoStart = true) {
  const [currentStep, setCurrentStep] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!autoStart) return;

    let step = -1;
    const timer = setInterval(() => {
      step++;
      if (step >= totalSteps) {
        setIsComplete(true);
        clearInterval(timer);
      } else {
        setCurrentStep(step);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [totalSteps, interval, autoStart]);

  const reset = useCallback(() => {
    setCurrentStep(-1);
    setIsComplete(false);
  }, []);

  return { currentStep, isComplete, reset };
}

/** Typing effect hook */
export function useTypingEffect(phrases: string[], interval = 600) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, interval);
    return () => clearInterval(timer);
  }, [phrases.length, interval]);

  return phrases[index];
}

/** Progressive list reveal hook */
export function useProgressiveReveal<T>(items: T[], delayPerItem = 500, startDelay = 0) {
  const [visibleItems, setVisibleItems] = useState<T[]>([]);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    items.forEach((item, i) => {
      const timer = setTimeout(() => {
        setVisibleItems((prev) => [...prev, item]);
      }, startDelay + i * delayPerItem);
      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, [items, delayPerItem, startDelay]);

  return visibleItems;
}

/** Auto-scroll to bottom */
export function useAutoScroll(deps: unknown[]) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }, deps);

  return ref;
}
