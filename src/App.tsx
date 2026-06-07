import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectOverview from './components/ProjectOverview';
import DesignPhilosophy from './components/DesignPhilosophy';
import BeforeAfter from './components/BeforeAfter';
import FloorBreakdown from './components/FloorBreakdown';
import TechnicalPlans from './components/TechnicalPlans';
import ExteriorGallery from './components/ExteriorGallery';
import VideoSection from './components/VideoSection';
import Workflow from './components/Workflow';
import FinalResult from './components/FinalResult';
import Footer from './components/Footer';

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      
        {/* SEO Metadata Setup */}
        <Helmet>
          <title>Quang House AI Visualization | Trực quan hóa kiến trúc bằng AI</title>
          <meta name="description" content="Hồ sơ case study trình bày quy trình dùng AI để chuyển bản vẽ mặt bằng 2D thành phối cảnh 3D, ngoại thất và video cinematic cho nhà phố 6 tầng." />
          
          {/* Open Graph Meta Tags */}
          <meta property="og:title" content="Quang House AI Visualization | Trực quan hóa kiến trúc bằng AI" />
          <meta property="og:description" content="Hồ sơ case study trình bày quy trình dùng AI để chuyển bản vẽ mặt bằng 2D thành phối cảnh 3D, ngoại thất và video cinematic cho nhà phố 6 tầng." />
          <meta property="og:image" content="/assets/Phối cảnh nhà anh Quang/Bối cảnh thực tế ban đêm.png" />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Quang House AI Studies" />
          
          {/* Twitter Card Details */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Quang House AI Visualization | Trực quan hóa kiến trúc bằng AI" />
          <meta name="twitter:description" content="Hồ sơ case study trình bày quy trình dùng AI để chuyển bản vẽ mặt bằng 2D thành phối cảnh 3D, ngoại thất và video cinematic cho nhà phố 6 tầng." />
          <meta name="twitter:image" content="/assets/Phối cảnh nhà anh Quang/Bối cảnh thực tế ban đêm.png" />
        </Helmet>

        {/* Global Page Skeleton */}
        <div className="min-h-screen flex flex-col font-sans overflow-x-hidden antialiased selection:bg-brand-gold selection:text-white">
          
          {/* Fixed Glassmorphism Navigation */}
          <Navbar />

          {/* Page Sections */}
          <main className="flex-grow">
            {/* Cinematic Front Page */}
            <Hero />
            
            {/* Parameters & Metrics Info */}
            <ProjectOverview />
            
            {/* Design & Concept Ethos */}
            <DesignPhilosophy />
            
            {/* Interactive Blueprint wipe slider */}
            <BeforeAfter />
            
            {/* Six Floors Visual Catalog */}
            <FloorBreakdown />

            {/* Original Technical Vector Plans References */}
            <TechnicalPlans />
            
            {/* Daylight / Evening Facade renders */}
            <ExteriorGallery />
            
            {/* Video Player Action Card */}
            <VideoSection />
            
            {/* Narrative Timeline */}
            <Workflow />
            
            {/* Brand Wrap Slogan */}
            <FinalResult />
          </main>

          {/* Architect Credits & Navigation Map */}
          <Footer />

        </div>
    </HelmetProvider>
  );
};

export default App;
