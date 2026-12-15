
import type React from "react";
import type { CSSProperties } from "react";

interface ContentProps {
  padding?: string;
  children: React.ReactNode;
}

function Content(props: ContentProps): React.ReactElement {
  const padding = props.padding ?? "20px";
  const children = props.children;

  const styles: CSSProperties = {
    padding,
  };

  return (
    <div className="hh-layout-content" style={styles}>
      {children}
    </div>
  );
}

export default Content;
