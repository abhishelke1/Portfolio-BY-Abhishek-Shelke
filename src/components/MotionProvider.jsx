import { createContext, useContext, useEffect, useState } from "react";

const MotionContext = createContext({ paused: false, toggle: () => {} });
export const useMotionPreference = () => useContext(MotionContext);

export default function MotionProvider({ children }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "active";
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [paused]);
  return (
    <MotionContext.Provider
      value={{ paused, toggle: () => setPaused((value) => !value) }}
    >
      {children}
    </MotionContext.Provider>
  );
}
