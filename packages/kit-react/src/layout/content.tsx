
import type React from "react";
import type { CSSProperties } from "react";

interface ContentProps {
  className?: string;
  padding?: string;
  children: React.ReactNode;
}

function Content(props: ContentProps): React.ReactElement {
  // Props
  const className = props.className ?? "";
  const padding = props.padding ?? "20px";
  const children = props.children;

  // ClassNames
  const classNames = `hh-layout-content ${className}`;

  const styles: CSSProperties = {
    padding,
  };

  return (
    <div className={classNames} style={styles}>
      {children}
    </div>
  );
}

export default Content;
