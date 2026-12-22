
import type React from "react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import useRouterTitle from "@/hooks/useRouterTitle";
import useElementHeightCssVariable from "./hooks/useElementHeightCssVariable";
import "./style/header-router.less";

interface HeaderRouterProps {
  className?: string;
  title: string;
}

function Header(props: HeaderRouterProps): React.ReactElement {
  // Props
  const className = props.className ?? "";
  const title = props.title;
  const routeTitle = useRouterTitle();
  const headerRef = useRef<HTMLDivElement>(null);

  // ClassNames
  const classNames = `hh-layout-header hh-router-header ${className}`;

  useElementHeightCssVariable(headerRef, "--hh-layout-header-height");

  return (
    <div ref={headerRef} className={classNames}>
      <h1>
        <Link className="hh-router-header__title" to="/">{title}</Link>
        <p className="hh-router-header__subtitle">{routeTitle ? `> ${routeTitle}` : ""}</p>
      </h1>
      {/* <a className="hh-router-header__more" href="http://studio.houheaven.com" target="_blank">更多插件</a> */}
    </div>
  );
}

export default Header;
