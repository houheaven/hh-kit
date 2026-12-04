
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

const HomeView = lazy(async () => import("@/views/home-view.tsx"));
const ImageDialogView = lazy(async () => import("@/views/image-dialog-view.tsx"));
const LayoutView = lazy(async () => import("@/views/layout-view.tsx"));

const router: ReturnType<typeof createBrowserRouter> = createBrowserRouter([
  { path: "/", element: <HomeView /> },
  { path: "/layout", element: <LayoutView /> },
  { path: "/image-dialog", element: <ImageDialogView /> },
  { path: "*", element: <Navigate to="/404" /> },
]);

export default router;
