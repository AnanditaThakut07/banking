"use client";

import CountUp from "react-countup";

interface AnimatedCounterProps {
  amount: number;
}

const AnimatedCounter = ({ amount }: AnimatedCounterProps) => {
  return (
    <CountUp
      end={amount}
      decimals={2}
      duration={2}
      prefix="₹"
    />
  );
};

export default AnimatedCounter;