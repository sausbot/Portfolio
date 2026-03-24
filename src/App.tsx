import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import LandingHero from './components/LandingHero/LandingHero';
import IndustryView from './components/IndustryView/IndustryView';
import ProjectsView from './components/ProjectsView/ProjectsView';
import Modal from './components/Modal/Modal';
import ProjectPage from './components/ProjectPage/ProjectPage';
import { companies, projects } from './data/portfolio';
import type { Company, View } from './types';
import './App.css';

function HomePage() {
  const [activeView, setActiveView] = useState<View>('industry');
  const [openCompany, setOpenCompany] = useState<Company | null>(null);

  return (
    <div className="page">
      <AnimatePresence mode="wait">
        {activeView === 'industry' ? (
          <motion.div
            key="industry"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <IndustryView companies={companies} onCompanyClick={setOpenCompany} />
          </motion.div>
        ) : (
          <motion.div
            key="projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ProjectsView projects={projects} />
          </motion.div>
        )}
      </AnimatePresence>

      <LandingHero activeView={activeView} onViewChange={setActiveView} />

      <AnimatePresence>
        {openCompany && (
          <Modal
            key="modal"
            company={openCompany}
            onClose={() => setOpenCompany(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  );
}
