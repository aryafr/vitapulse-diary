import { useEffect, useState } from 'react';
import { animate, useMotionValue } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  className?: string;
  duration?: number;
}

/**
 * Smooth spring-interpolated tabular numeric readout for calories, macros, and hydration.
 */
export function AnimatedNumber({
  value,
  className = '',
  duration = 0.55,
}: AnimatedNumberProps) {
  const motionVal = useMotionValue(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const controls = animate(motionVal, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, duration, motionVal]);

  return <span className={`tabular-nums ${className}`}>{display}</span>;
}
