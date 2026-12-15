
import type React from "react";
import { useRef } from "react";
import useElementHeightCssVariable from "./hooks/useElementHeightCssVariable";

interface FooterProps {
  children: React.ReactNode;
}

function Footer(props: FooterProps): React.ReactElement {
  const { children } = props;
  const footerRef = useRef<HTMLDivElement>(null);

  useElementHeightCssVariable(footerRef, "--hh-layout-footer-height");

  return (
    <div ref={footerRef} className="hh-layout-footer">
      {children}
    </div>
  );
}

export default Footer;
