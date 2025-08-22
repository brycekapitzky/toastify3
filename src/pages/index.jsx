import Layout from "./Layout.jsx";

import AllCampaigns from "./AllCampaigns";

import BuildCampaign from "./BuildCampaign";

import B2BDatabase from "./B2BDatabase";

import Toaster from "./Toaster";

import Inbox from "./Inbox";

import CRM from "./CRM";

import AIReplies from "./AIReplies";

import Activity from "./Activity";

import Profile from "./Profile";

import CampaignPreview from "./CampaignPreview";

import CampaignDetail from "./CampaignDetail";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    AllCampaigns: AllCampaigns,
    
    BuildCampaign: BuildCampaign,
    
    B2BDatabase: B2BDatabase,
    
    Toaster: Toaster,
    
    Inbox: Inbox,
    
    CRM: CRM,
    
    AIReplies: AIReplies,
    
    Activity: Activity,
    
    Profile: Profile,
    
    CampaignPreview: CampaignPreview,
    
    CampaignDetail: CampaignDetail,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<AllCampaigns />} />
                
                
                <Route path="/AllCampaigns" element={<AllCampaigns />} />
                
                <Route path="/BuildCampaign" element={<BuildCampaign />} />
                
                <Route path="/B2BDatabase" element={<B2BDatabase />} />
                
                <Route path="/Toaster" element={<Toaster />} />
                
                <Route path="/Inbox" element={<Inbox />} />
                
                <Route path="/CRM" element={<CRM />} />
                
                <Route path="/AIReplies" element={<AIReplies />} />
                
                <Route path="/Activity" element={<Activity />} />
                
                <Route path="/Profile" element={<Profile />} />
                
                <Route path="/CampaignPreview" element={<CampaignPreview />} />
                
                <Route path="/CampaignDetail" element={<CampaignDetail />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}