
import { useState, useEffect } from "react";
import { useMatches } from "react-router-dom";

function useRouterTitle(): string {
  const matches = useMatches();
  const [title, setTitle] = useState("");

  useEffect(() => {
    // 类型守卫
    const handle: unknown = matches.length > 1 ? matches[1].handle : undefined;
    let routerTitle = "";
    if (typeof handle === "object" && handle !== null && "title" in handle && typeof handle.title === "string") {
      routerTitle = handle.title;
    }
    setTitle(routerTitle);
    document.title = routerTitle ? `${routerTitle} | React` : "React";
  }, [matches]);

  return title;
}

export default useRouterTitle;
