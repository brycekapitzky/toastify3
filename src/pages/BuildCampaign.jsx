
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DeliverabilityCard from "../components/campaign-builder/DeliverabilityCard";
import EmailSequenceEditor, { initialSequence } from "../components/campaign-builder/EmailSequenceEditor";
import ConfigurationCard from "../components/campaign-builder/ConfigurationCard";
import { SlidersHorizontal, Users, RadioTower, Eye } from "lucide-react";
import { motion } from "framer-motion";

export default function BuildCampaign() {
  const [prospectSlider, setProspectSlider] = useState([12.2]);
  const [dailySendSlider, setDailySendSlider] = useState([25]);
  const [sequence, setSequence] = useState(initialSequence || []);
  
  const estimatedReach = 23432;
  const targetProspects = Math.round((prospectSlider[0] / 100) * estimatedReach);
  const dailyEmails = Math.round((dailySendSlider[0] / 100) * 10000);
  const campaignDuration = dailyEmails > 0 ? Math.ceil(targetProspects / dailyEmails) : 0;
  
  const numberOfStages = sequence.length;
  const costPerEmail = targetProspects > 10000 ? 0.02 : 0.03;
  const totalCost = (numberOfStages * targetProspects * costPerEmail).toFixed(2);

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="bg-transparent min-h-full">
      <motion.div 
        className="max-w-4xl mx-auto space-y-8"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {/* 1. Campaign Name + Target Filters */}
        <motion.div variants={cardVariants}>
          <Card className="bg-white/70 backdrop-blur-sm shadow-lg border-gray-200/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <SlidersHorizontal className="w-5 h-5 text-blue-600" />
                </span>
                Campaign Name + Target Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="campaign-name">Campaign Name</Label>
                <Input 
                  id="campaign-name" 
                  placeholder="e.g., Tech Startup Outreach" 
                  defaultValue="Tech Startup Outreach"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Job Titles</Label>
                  <Select defaultValue="ceo-vp">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ceo-vp">CEO, VP Sales</SelectItem>
                      <SelectItem value="directors">Directors</SelectItem>
                      <SelectItem value="managers">Managers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Industries</Label>
                  <Select defaultValue="tech">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tech">Technology</SelectItem>
                      <SelectItem value="saas">SaaS</SelectItem>
                      <SelectItem value="fintech">Fintech</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Company Size</Label>
                  <Select defaultValue="51-200">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 employees</SelectItem>
                      <SelectItem value="11-50">11-50 employees</SelectItem>
                      <SelectItem value="51-200">51-200 employees</SelectItem>
                      <SelectItem value="201-500">201-500 employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Location</Label>
                  <Select defaultValue="us">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="canada">Canada</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 border-t gap-2">
                <div>
                  <div className="font-semibold text-lg">Estimated reach: {estimatedReach.toLocaleString()} prospects</div>
                  <div className="text-sm text-gray-500">Based on current filters</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-lg">Total campaign cost: ${totalCost}</div>
                  <div className="text-sm text-gray-500">
                    Based on {sequence.length} email stages
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* 2. How Many Results to Enroll */}
        <motion.div variants={cardVariants}>
          <Card className="bg-white/70 backdrop-blur-sm shadow-lg border-gray-200/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <span className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </span>
                How many emails do you want to send?
              </CardTitle>
              <p className="text-sm text-gray-500 mt-1 pl-11">
                Choose how many prospects from your estimated reach of {estimatedReach.toLocaleString()} you want to target in this campaign.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Target Prospects</span>
                <span className="text-sm font-semibold">{targetProspects.toLocaleString()} prospects</span>
              </div>
              <Slider 
                value={prospectSlider} 
                onValueChange={setProspectSlider} 
                max={100} 
                step={0.1} 
                className="mt-4" 
              />
              <div className="text-center">
                <span className="text-sm text-gray-500">{prospectSlider[0]}% of available prospects</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* 3. Daily Send Volume */}
        <motion.div variants={cardVariants}>
          <Card className="bg-white/70 backdrop-blur-sm shadow-lg border-gray-200/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <RadioTower className="w-5 h-5 text-orange-600" />
                </span>
                Daily Send Volume
              </CardTitle>
              <p className="text-sm text-gray-500 mt-1 pl-11">
                Send up to 10,000 emails per day with Toastify. Our rotating senders protect your inbox while maximizing deliverability.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Daily Email Limit</span>
                <span className="text-sm font-semibold">{dailyEmails.toLocaleString()} emails/day</span>
              </div>
              <Slider 
                value={dailySendSlider} 
                onValueChange={setDailySendSlider} 
                max={100} 
                step={1} 
                className="mt-4" 
              />
              <div className="text-center">
                <span className="text-sm text-gray-500">Campaign duration: {campaignDuration} days</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* 4. Enterprise-Grade Deliverability */}
        <motion.div variants={cardVariants}>
          <DeliverabilityCard />
        </motion.div>

        {/* 5. AI Email Sequence */}
        <motion.div variants={cardVariants}>
          <EmailSequenceEditor sequence={sequence} setSequence={setSequence} />
        </motion.div>

        {/* 6. Campaign Configuration & Launch */}
        <motion.div variants={cardVariants}>
          <ConfigurationCard />
        </motion.div>
      </motion.div>

      {/* 7. Footer Actions */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm border-t p-4 z-20">
        <div className="max-w-4xl mx-auto flex justify-center items-center">
          <Link to={createPageUrl("CampaignPreview")}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 hover:from-blue-700 hover:to-purple-700 px-16 py-8 text-lg font-bold shadow-2xl transform hover:scale-105 transition-transform duration-300"
            >
              <Eye className="w-6 h-6 mr-3" />
              Preview Campaign
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
