
/* eslint-disable react/function-component-definition */

import React, { useRef } from "react";
import { Link } from "react-router-dom";
import useRouterTitle from "@/hooks/useRouterTitle";
import useElementHeightCssVariable from "./hooks/useElementHeightCssVariable";
import "./style/header-router.less";

function Header(): React.ReactElement {
  const headerRef = useRef<HTMLDivElement>(null);
  const title = useRouterTitle();

  useElementHeightCssVariable(headerRef, "--hh-layout-header-height");

  return (
    <div ref={headerRef} className="hh-router-header">
      <h1>
        <Link className="hh-router-header__title" to="/">React</Link>
        <p className="hh-router-header__subtitle">{title ? `> ${title}` : ""}</p>
      </h1>
      <a className="hh-router-header__more" href="http://studio.houheaven.com" rel="noreferrer" target="_blank">更多插件</a>
    </div>
  );
}

export default Header;
