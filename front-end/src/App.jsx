import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Page Components
import HeroSection from './components/Hero';
import Services from './components/Services';
import WhoWeAre from './components/WhoWeAre';
import DevelopmentPage from './components/DevelopmentPage';
import Contact from './components/Contact';
import ProgramsPage from './components/ProgramsPage';
import About from './components/About';
import NewsEventsPage from './components/NewsEventsPage';
// import History from './components/History';
import Leadership from './components/Leadership';
// import MissionVision from './components/MissionVision';
import Mission from './pages/institutional/Mission';
import Vision from './pages/institutional/Vision';
import Goal from './pages/institutional/Goal';
import AnnualReport from './pages/institutional/AnnualReport';
import AuditSummary from './pages/institutional/AuditSummary';
import OrganizationalAssessment from './pages/institutional/OrganizationalAssessment';
import RegionalMembers from './pages/institutional/RegionalMembers';
import StructuralPlan from './pages/institutional/StructuralPlan';
import Performance from './pages/institutional/Performance';
//end of the first navlink components

//resurce development
import LocalDonors from './pages/Resource Development/LocalDonors';
import InternationalDonors from './pages/Resource Development/InternationalDonors';
import SocialEnterprise from './pages/Resource Development/SocialEnterprise';
//parters
import Partners from './pages/Partnership/Partners';
import OngoingOpportunities from './pages/Partnership/OngoingOpportunities';
import PartnershipInvitations from './pages/Partnership/PartnershipInvitations';

//economic empowerment
import TrainingOpportunities from './pages/economic/TrainingOpportunities';
import ConsultingGuidance from './pages/economic/ConsultingGuidance';
import MediaAdvocacy from './pages/economic/MediaAdvocacy';
import PeaceBuilding from './pages/economic/PeaceBuildingPage';
import PeaceEducation from './pages/economic/PeaceEducation';
import SuccessStories from './pages/economic/SuccessStories';
import ResourceLibrary from './components/ResourceLibrary';
//news and event
import News from './pages/news/News';
import Events from './pages/news/Events';
import Milestones from './pages/news/Milestones';
import PeaceBuildingPage from './pages/economic/PeaceBuildingPage';
import Women from './components/Womencard'
import ImageGallery from './components/ImageGallery';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
<Women/>
<ImageGallery/>
                  <Services />
                  <WhoWeAre />
                  <Contact/>
                </>
              }
            />

            {/* Development Page */}
            <Route path="/About" element={<About />} />
            {/* <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/development" element={<DevelopmentPage />} />
            <Route path="/news-events" element={<NewsEventsPage />} /> */}
            <Route path="/contact" element={<Contact />} />
            
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/resource-library" element={<ResourceLibrary />} />
         {/* Institutional Change Routes */}
            <Route path="/mission" element={<Mission />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/goal" element={<Goal />} />
            <Route path="/annual-report" element={<AnnualReport />} />
            <Route path="/audit-summary" element={<AuditSummary />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/organization-assessment" element={<OrganizationalAssessment />} />
            <Route path="/structural-plan" element={<StructuralPlan />} />
            <Route path="/associations" element={<RegionalMembers />} />

           {/* Resource Development Routes */}
            <Route path="/local-donors" element={<LocalDonors />} />
            <Route path="/international-donors" element={<InternationalDonors />} />
            <Route path="/social-enterprise" element={<SocialEnterprise />} />
            
            {/* Partnership Routes */}
            <Route path="/partners" element={<Partners />} />
            <Route path="/ongoing-opportunities" element={<OngoingOpportunities />} />
            <Route path="/partnership-invitations" element={<PartnershipInvitations />} />
            
            {/* Economic Empowerment Routes */}
            <Route path="/training-opportunities" element={<TrainingOpportunities />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/consulting-guidance" element={<ConsultingGuidance />} />
            {/* <Route path="/peace-building" element={<PeaceBuilding />} /> */}
            <Route path="/media-advocacy" element={<MediaAdvocacy />} />
            <Route path="/peace-education" element={<PeaceEducation />} />
            <Route path="/peace-dialogue" element={<PeaceBuildingPage />} />

            {/* News & Events Routes */}
            <Route path="/news" element={<News />} />
            <Route path="/events" element={<Events />} />
            <Route path="/milestones" element={<Milestones />} />
            
            {/* Admin Route */}
            {/* <Route path="/admin" element={<Admin />} />  */}
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
