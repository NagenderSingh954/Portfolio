import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/layout/Navbar";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { WorkPage } from "./pages/WorkPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { GuestbookPage } from "./pages/GuestbookPage";
import { BookACallPage } from "./pages/BookACallPage";
import { HireMePage } from "./pages/HireMePage";
import {
  AttributionPage,
  BucketListPage,
  LegalPage,
  LinksPage,
  UsesPage,
} from "./pages/MiscPages";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative min-h-screen w-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/guestbook" element={<GuestbookPage />} />
            <Route path="/contact" element={<BookACallPage />} />
            <Route path="/book-a-call" element={<BookACallPage />} />
            <Route path="/hireme" element={<HireMePage />} />
            <Route path="/uses" element={<UsesPage />} />
            <Route path="/workspace" element={<UsesPage />} />
            <Route path="/bucketlist" element={<BucketListPage />} />
            <Route path="/attribution" element={<AttributionPage />} />
            <Route path="/links" element={<LinksPage />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms-of-use" element={<LegalPage type="terms" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
