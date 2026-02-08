import { useViewportSize } from './hooks/useViewportSize';

export function Demo() {
  const { width, height } = useViewportSize();

  return (
    <>
      Width: {width}, height: {height}
    </>
  );
}