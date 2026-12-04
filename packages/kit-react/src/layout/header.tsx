 
/* eslint-disable react/function-component-definition */

import React, { useRef } from "react";
import useElementHeightCssVariable from "./hooks/useElementHeightCssVariable";

interface HeaderProps {
  className?: string;
  children: React.ReactNode;
}

function Header(props: HeaderProps): React.ReactElement {
  const children = props.children;
  const className = props.className ?? "";
  const headerRef = useRef<HTMLDivElement>(null);

  useElementHeightCssVariable(headerRef, "--hh-layout-header-height");

  return (
    <div ref={headerRef} className={`hh-layout-header ${className}`}>
      {children}
    </div>
  );
}

export default Header;
