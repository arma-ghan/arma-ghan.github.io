import { useEffect, useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useReveals } from "@/components/Reveal";
import { arrived } from "@/lib/arrival";
import { pageMeta } from "@/lib/data";
import { AboutPage } from "@/pages/AboutPage";
import { GraphicPage } from "@/pages/GraphicPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProjectPage } from "@/pages/ProjectPage";
import { ResumePage } from "@/pages/ResumePage";

// There is no layout to measure while prerendering.
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function App() {
  const { pathname } = useLocation();
  useIsoLayout(arrived, [pathname]);
  useReveals();
  useEffect(() => {
    document.title = pageMeta(pathname).title;
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/projects/graphic-design" element={<GraphicPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        {/* Addresses from earlier versions of the site */}
        <Route path="/portfolio" element={<Navigate to="/" replace />} />
        <Route path="/portfolio/:slug" element={<OldProject />} />
        <Route path="/contact" element={<Navigate to="/about/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

function OldProject() {
  return <Navigate to={`/projects/${useParams().slug}/`} replace />;
}
