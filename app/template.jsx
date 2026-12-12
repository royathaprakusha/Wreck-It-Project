"use client";

import useScrollProgress from "../hooks/useScrollProgress";

const Template = ({ children }) => {
  const completion = useScrollProgress();

  return (
    <>
      <div>{children}</div>
      {/* Reading progress bar */}
      <span
        aria-hidden="true"
        style={{ transform: `translateY(${completion - 100}%)` }}
        className="pointer-events-none fixed bottom-0 right-0 top-0 z-50 w-1 bg-primary transition-transform duration-300 ease-out"
      />
    </>
  );
};

export default Template;
