
import { useEffect } from "react";

function useElementHeightCssVariable<T extends HTMLElement>(
  elementRef: React.RefObject<T | null>,
  variableName: string
): void {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const root = document.documentElement;

    const updateHeight = (): void => {
      const height = element.getBoundingClientRect().height;
      root.style.setProperty(variableName, `${height}px`);
      // console.log(height);
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element, { box: "border-box" });

    return (): void => {
      observer.disconnect();
      root.style.removeProperty(variableName);
    };
  }, [elementRef, variableName]);
}

export default useElementHeightCssVariable;
