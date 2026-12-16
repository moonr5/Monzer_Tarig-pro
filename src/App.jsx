import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import About from "./pages/About";
import CaseStudy from "./pages/CaseStudy";
import ContactPage from "./pages/ContactPage";
import CredentialsPage from "./pages/CredentialsPage";
import EducationPage from "./pages/EducationPage";
import ExperiencePage from "./pages/ExperiencePage";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Practice from "./pages/Practice";
import SystemsPage from "./pages/SystemsPage";
import Work from "./pages/Work";
import WritingPage from "./pages/WritingPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:id" element={<CaseStudy />} />
        <Route path="/systems" element={<SystemsPage />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/credentials" element={<CredentialsPage />} />
        <Route path="/writing" element={<WritingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
