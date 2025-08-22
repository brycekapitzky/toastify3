

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Campaign } from "@/api/entities";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Plus,
  Database,
  MessageSquare,
  Inbox,
  Users,
  Bot,
  Activity,
  User,
  ChevronLeft,
  ChevronRight,
  Menu, // Added
  X,    // Added (though currently unused in this implementation)
} from "lucide-react";
import { Button } from "@/components/ui/button";

const baseNavigationItems = [
  { title: "All Campaigns", url: createPageUrl("AllCampaigns"), icon: Mail, color: "text-blue-500" },
  { title: "Build a Campaign", url: createPageUrl("BuildCampaign"), icon: Plus, color: "text-green-500" },
  { title: "B2B Database", url: createPageUrl("B2BDatabase"), icon: Database, color: "text-purple-500" },
  { title: "Toaster", url: createPageUrl("Toaster"), icon: MessageSquare, color: "text-orange-500" },
  { title: "Inbox", url: createPageUrl("Inbox"), icon: Inbox, color: "text-red-500" },
  { title: "CRM", url: createPageUrl("CRM"), icon: Users, color: "text-yellow-600" },
  { title: "AI Replies", url: createPageUrl("AIReplies"), icon: Bot, color: "text-indigo-500" },
  { title: "Activity", url: createPageUrl("Activity"), icon: Activity, color: "text-pink-500" },
];

const profileItem = {
  title: "Profile",
  url: createPageUrl("Profile"),
  icon: User,
};

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // New state for mobile menu
  const [navigationItems, setNavigationItems] = useState(baseNavigationItems);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkActiveCampaigns = async () => {
      try {
        const campaigns = await Campaign.list();
        const hasActiveCampaign = campaigns.some(c => c.status === 'Active');
        
        const buildCampaignItem = baseNavigationItems.find(item => item.title === 'Build a Campaign');
        const allCampaignsItem = baseNavigationItems.find(item => item.title === 'All Campaigns');
        const otherItems = baseNavigationItems.filter(item => !['Build a Campaign', 'All Campaigns'].includes(item.title));

        if (hasActiveCampaign) {
          setNavigationItems([allCampaignsItem, buildCampaignItem, ...otherItems]);
        } else {
          setNavigationItems([buildCampaignItem, allCampaignsItem, ...otherItems]);
        }
      } catch (error) {
        console.error("Failed to load campaigns for navigation ordering:", error);
        // Keep default order on error
        setNavigationItems(baseNavigationItems);
      } finally {
        setIsLoading(false);
      }
    };

    checkActiveCampaigns();
  }, []);

  useEffect(() => {
    // Close mobile menu on route change
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const isActivePage = (url) => {
    return location.pathname === url;
  };

  const pageInfo = {
    BuildCampaign: { title: "Build a Campaign", subtitle: "Build your cold email outreach campaign" },
    AllCampaigns: { title: "All Campaigns", subtitle: "Monitor and manage all your outreach campaigns." },
    B2BDatabase: { title: "B2B Database", subtitle: "Search and discover prospects for your campaigns" }, // Corrected key to match baseNavigationItems
    AIReplies: { title: "AI Replies", subtitle: "Automated intelligent email responses powered by AI" },
  };

  const title = pageInfo[currentPageName]?.title || currentPageName.replace(/([A-Z])/g, ' $1').trim();
  const subtitle = pageInfo[currentPageName]?.subtitle || "Manage your cold email outreach campaigns";

  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between h-20">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className={`flex items-center gap-3 transition-opacity duration-300 ${isCollapsed && !isMobileMenuOpen ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}
        >
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
            <Mail className="w-5 h-5 text-white" />
          </div>
          {(!isCollapsed || isMobileMenuOpen) && (
            <div>
              <h2 className="font-bold text-gray-900 text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">OutreachPro</h2>
              <p className="text-xs text-gray-500">Cold Email Platform</p>
            </div>
          )}
        </motion.div>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className={`hidden md:flex hover:bg-gray-100 transition-colors duration-200`}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          )}
        </Button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <motion.div 
          className="space-y-1"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.05,
              },
            },
          }}
        >
          {isLoading ? (
            <div className="p-4 text-center text-sm text-gray-500">Loading...</div>
          ) : (
            navigationItems.map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Link
                  to={item.url}
                  className={`
                    flex items-center gap-4 px-3 py-2.5 rounded-lg transition-all duration-200 group relative
                    ${isActivePage(item.url)
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100 hover:hover:bg-gray-100 hover:text-gray-900'
                    }
                    ${isCollapsed && !isMobileMenuOpen ? 'justify-center' : ''}
                  `}
                  title={(isCollapsed && !isMobileMenuOpen) ? item.title : ''}
                >
                  {isActivePage(item.url) && <motion.div layoutId="active-nav-indicator" className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-r-full" />}
                  <item.icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isActivePage(item.url) ? 'text-blue-600' : item.color}`} />
                  {(!isCollapsed || isMobileMenuOpen) && (
                    <span className="font-medium text-sm">{item.title}</span>
                  )}
                </Link>
              </motion.div>
            ))
          )}
        </motion.div>
      </nav>

      {/* Profile Section (anchored to bottom) */}
      <div className="p-3 border-t border-gray-100">
        <Link
          to={profileItem.url}
          className={`
            flex items-center gap-4 px-3 py-2.5 rounded-lg transition-all duration-200 group
            ${isActivePage(profileItem.url)
              ? 'bg-blue-50 text-blue-700'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }
            ${isCollapsed && !isMobileMenuOpen ? 'justify-center' : ''}
          `}
          title={(isCollapsed && !isMobileMenuOpen) ? profileItem.title : ''}
        >
          <profileItem.icon className={`w-5 h-5 flex-shrink-0 ${isActivePage(profileItem.url) ? 'text-blue-700' : 'text-gray-500'}`} />
          {(!isCollapsed || isMobileMenuOpen) && (
            <span className="font-medium text-sm">{profileItem.title}</span>
          )}
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-gray-50/50">
      {/* Sidebar for Desktop */}
      <div className={`
        bg-white border-r border-gray-200 flex-col transition-all duration-300 ease-in-out
        hidden md:flex
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}>
        <SidebarContent />
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col z-50 md:hidden"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50">
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/80 px-4 sm:px-6 py-4 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
               <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="md:hidden"
                >
                  <Menu className="w-5 h-5 text-gray-600" />
                </Button>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                  {title}
                </h1>
                <p className="text-sm text-gray-500 mt-1 hidden sm:block">
                  {subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link to={createPageUrl("Profile")}>
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center cursor-pointer">
                  <User className="w-5 h-5 text-white" />
                </div>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPageName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="p-4 sm:p-6"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

