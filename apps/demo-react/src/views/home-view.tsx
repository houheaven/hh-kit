
import type React from "react";
import { useCallback } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import { Layout } from "@houheaven/kit-react";
import "./home-view.css";

interface NavEntry {
  path: string;
  label: string;
}

const entries: NavEntry[] = [
  { path: "/layout", label: "Layout" },
  { path: "/image-dialog", label: "ImageDialog" },
];

interface NavItemProps {
  entry: NavEntry;
}

function NavItem({ entry }: NavItemProps): React.JSX.Element {
  const navigate = useNavigate();
  const handleClick = useCallback((): void => {
    navigate(entry.path);
  }, [navigate, entry.path]);
  return (
    <Button type="primary" onClick={handleClick}>{entry.label}</Button>
  );
}

function HomeView(): React.JSX.Element {
  return (
    <Layout className="home-view">
      <Layout.Header className="hero">
        <h1>hh-kit React Demo</h1>
        <p className="subtitle">React 18 组件预览与调试</p>
      </Layout.Header>

      <section className="nav-section">
        <h2>组件导航</h2>
        <div className="nav-grid">
          {entries.map(entry => (
            <NavItem key={entry.path} entry={entry} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default HomeView;
