
import type React from "react";
import { useRef } from "react";
import useElementHeightCssVariable from "./hooks/useElementHeightCssVariable";

interface FooterProps {
  className?: string;
  children: React.ReactNode;
}

function Footer(props: FooterProps): React.ReactElement {
  // Props
  const className = props.className ?? "";
  const children = props.children;
  const footerRef = useRef<HTMLDivElement>(null);

  // ClassNames
  const classNames = `hh-layout-footer ${className}`;

  useElementHeightCssVariable(footerRef, "--hh-layout-footer-height");

  return (
    <div ref={footerRef} className={classNames}>
      {children}
    </div>
  );
}

export default Footer;
