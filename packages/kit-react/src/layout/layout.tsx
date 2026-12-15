
import type React from "react";
import "./style/layout.less";

interface LayoutProps {
  className?: string;
  footerMode?: "below-fold" | "within-viewport";
  children: React.ReactNode;
}

function Layout(props: LayoutProps): React.JSX.Element {
  // Props
  const className = props.className ?? "";
  const footerMode = props.footerMode ?? "below-fold";
  const children = props.children;

  // ClassNames
  const classNames = `hh-layout footer-mode-${footerMode} ${className}`;

  return (
    <div className={classNames}>
      {children}
    </div>
  );
}

export default Layout;
