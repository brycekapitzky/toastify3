
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Building,
  MapPin,
  Users,
  Briefcase,
  Tag,
  Calendar,
  DollarSign,
  Cpu,
  Barcode,
  Copy,
  Globe,
  SlidersHorizontal, // This icon is imported but not used in the existing or new code. Keeping it as it was there.
  Badge,
  Sparkles
} from 'lucide-react';

const FilterSection = ({ title, icon: Icon, children }) => (
  <AccordionItem value={title}>
    <AccordionTrigger className="text-sm font-semibold hover:no-underline px-3 py-2.5">
      <div className="flex items-center gap-3">
        <Icon className="w-4 h-4 text-gray-500" />
        <span>{title}</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="px-3 pt-2 pb-4 space-y-4">
      {children}
    </AccordionContent>
  </AccordionItem>
);

export default function FilterSidebar({ filters, onFilterChange }) {
  const handleManagementLevelChange = (level, checked) => {
    const currentLevels = filters.managementLevels || [];
    const newLevels = checked
      ? [...currentLevels, level]
      : currentLevels.filter(l => l !== level);
    onFilterChange('managementLevels', newLevels);
  };

  const handleFundingStageChange = (stage, checked) => {
    const currentStages = filters.fundingStages || [];
    const newStages = checked
      ? [...currentStages, stage]
      : currentStages.filter(s => s !== stage);
    onFilterChange('fundingStages', newStages);
  };

  return (
    <div className="w-80 border-r border-gray-200 bg-white flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Search Filters</h2>
            <div className="text-right">
                <p className="text-lg font-bold text-blue-600">231.3M</p>
                <p className="text-xs font-semibold text-gray-500">Total Prospects</p>
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Accordion type="multiple" defaultValue={['Job Titles', 'Location']} className="w-full">
          <FilterSection title="Job Titles" icon={Briefcase}>
            <Input
              placeholder="Search job titles..."
              value={Array.isArray(filters.jobTitles) ? filters.jobTitles.join(', ') : ''}
              onChange={(e) => onFilterChange('jobTitles', e.target.value.split(',').map(t => t.trim()))}
            />
            <div className="space-y-2 pt-2">
              <Label>Management Level</Label>
              {['C-Suite', 'VP', 'Director', 'Manager'].map(level => (
                <div key={level} className="flex items-center space-x-2">
                  <Checkbox
                    id={`level-${level}`}
                    checked={Array.isArray(filters.managementLevels) && filters.managementLevels.includes(level)}
                    onCheckedChange={(checked) => handleManagementLevelChange(level, checked)}
                  />
                  <Label htmlFor={`level-${level}`} className="text-sm font-normal">{level}</Label>
                </div>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Company" icon={Building}>
            <Input
              placeholder="Company name or domain..."
              value={filters.company || ''}
              onChange={e => onFilterChange('company', e.target.value)}
            />
          </FilterSection>

          <FilterSection title="Location" icon={MapPin}>
            <Input
              placeholder="City, state, country..."
              value={filters.location || ''}
              onChange={e => onFilterChange('location', e.target.value)}
            />
          </FilterSection>

          <FilterSection title="Company Size" icon={Users}>
             <Label>Number of Employees</Label>
             <Slider
              value={[filters.companySize_gte || 0, filters.companySize_lte || 1000]}
              onValueChange={([gte, lte]) => {
                onFilterChange('companySize_gte', gte);
                onFilterChange('companySize_lte', lte);
              }}
              max={1000} step={10} className="mt-4"
            />
             <div className="flex justify-between text-xs text-gray-500">
                <span>{filters.companySize_gte || 0}</span>
                <span>{(filters.companySize_lte || 1000) >= 1000 ? '1000+' : (filters.companySize_lte || 1000)}</span>
             </div>
          </FilterSection>

          <FilterSection title="Industry & Keywords" icon={Tag}>
            <Input
              placeholder="e.g. SaaS, Fintech..."
              value={filters.industry || ''}
              onChange={e => onFilterChange('industry', e.target.value)}
            />
          </FilterSection>

          <FilterSection title="Founded Year" icon={Calendar}>
             <Input
                type="number"
                placeholder="e.g. 2015"
                value={filters.foundedYear || ''}
                onChange={e => onFilterChange('foundedYear', e.target.value)}
              />
          </FilterSection>

          <FilterSection title="Funding" icon={DollarSign}>
             <div className="space-y-2">
                {['Seed', 'Series A', 'Series B', 'Public'].map(stage => (
                  <div key={stage} className="flex items-center space-x-2">
                    <Checkbox
                      id={`stage-${stage}`}
                      checked={Array.isArray(filters.fundingStages) && filters.fundingStages.includes(stage)}
                      onCheckedChange={(checked) => handleFundingStageChange(stage, checked)}
                    />
                    <Label htmlFor={`stage-${stage}`} className="text-sm font-normal">{stage}</Label>
                  </div>
                ))}
            </div>
          </FilterSection>

          <FilterSection title="Revenue" icon={DollarSign}>
            <Badge variant="outline" className="mb-2">Advanced Filter</Badge>
            <Input
              placeholder="e.g. $10M - $50M"
              value={filters.revenue || ''}
              onChange={e => onFilterChange('revenue', e.target.value)}
            />
          </FilterSection>

          <FilterSection title="Technologies Used" icon={Cpu}>
            <Input
              placeholder="e.g., Salesforce, AWS..."
              value={Array.isArray(filters.technologies) ? filters.technologies.join(', ') : ''}
              onChange={(e) => onFilterChange('technologies', e.target.value.split(',').map(t => t.trim()))}
            />
          </FilterSection>

          <FilterSection title="SIC / NAICS Codes" icon={Barcode}>
            <Input
              placeholder="Enter codes..."
              value={filters.sicNaicsCodes || ''}
              onChange={e => onFilterChange('sicNaicsCodes', e.target.value)}
            />
          </FilterSection>

          <FilterSection title="Company Lookalikes" icon={Copy}>
             <Input
                placeholder="Enter company name..."
                value={filters.companyLookalikes || ''}
                onChange={e => onFilterChange('companyLookalikes', e.target.value)}
             />
          </FilterSection>

          <FilterSection title="Location Territories" icon={Globe}>
             <Input
                placeholder="e.g. West Coast"
                value={filters.locationTerritories || ''}
                onChange={e => onFilterChange('locationTerritories', e.target.value)}
             />
          </FilterSection>

          <FilterSection title="AI Filters" icon={Sparkles}>
            <Badge variant="outline" className="mb-2 bg-blue-50 text-blue-700 border-blue-200">New!</Badge>
            <p className="text-sm text-gray-600">AI-powered suggestions coming soon.</p>
          </FilterSection>

        </Accordion>
      </div>

      <div className="p-3 border-t border-gray-200">
        <Button variant="ghost" className="w-full justify-start">Clear all</Button>
      </div>
    </div>
  );
}
