
import type React from "react";
import loading from "@/images/react-logo.svg";
import "./loading.less";

function Loading(): React.ReactElement {
  return (
    <div className="page-loading">
      <img className="logo" src={loading} />
    </div>
  );
}

export default Loading;
