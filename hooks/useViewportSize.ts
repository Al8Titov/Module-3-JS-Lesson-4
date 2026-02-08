



import { useState } from 'react';
import { useWindowEvent } from './useWindowEvent';

type ViewportSize = {
  width: number;
  height: number;
};

export function useViewportSize() {
  const [size, setSize] = useState<ViewportSize>(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  const updateSize = () => {
    setSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  useWindowEvent('resize', updateSize);

  return size;
}