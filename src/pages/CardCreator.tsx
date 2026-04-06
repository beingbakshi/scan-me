import React, { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import CardPreview from '@/components/card/CardPreview';
import TemplateSelector from '@/components/card/TemplateSelector';
import CustomizationPanel from '@/components/card/CustomizationPanel';
import ExportOptions from '@/components/card/ExportOptions';
import BackButton from '@/components/BackButton';
import Navbar from '@/components/Navbar';
import { Download, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import { motion, AnimatePresence } from 'framer-motion';

export interface CardData {
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  github: string;
  address: string;
  bio: string;
  skills: string[];
  languages: string[];
  timezone: string;
  profileImage?: string;
  companyLogo?: string;
  template: string;
  professionTheme:
    | 'business'
    | 'student'
    | 'doctor'
    | 'engineer'
    | 'designer'
    | 'lawyer'
    | 'teacher'
    | 'real-estate'
    | 'photographer'
    | 'marketing';
  customColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  customFont: string;
  animations: boolean;
  theme: 'light' | 'dark' | 'gradient';
  showBio: boolean;
  showSkills: boolean;
  showSocial: boolean;
  borderRadius: number;
  backgroundImage?: string;
  backgroundImageFit: 'cover' | 'contain' | 'stretch';
  backgroundOverlay: number;
}

const CardCreator = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [generatedCard, setGeneratedCard] = useState<CardData | null>(null);

  const [cardData, setCardData] = useState<CardData>({
    name: '',
    title: '',
    company: '',
    email: '',
    phone: '',
    website: '',
    linkedin: '',
    twitter: '',
    instagram: '',
    github: '',
    address: '',
    bio: '',
    skills: [],
    languages: [],
    timezone: '',
    template: 'modern',
    professionTheme: 'business',
    customColors: {
      primary: '#3B82F6',
      secondary: '#1F2937',
      accent: '#10B981'
    },
    customFont: 'Inter',
    animations: true,
    theme: 'light',
    showBio: true,
    showSkills: true,
    showSocial: true,
    borderRadius: 16,
    backgroundImageFit: 'cover',
    backgroundOverlay: 25
  });

  const updateCardData = (field: keyof CardData, value: unknown) => {
    setCardData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSkillAdd = (skill: string) => {
    if (skill.trim() && !cardData.skills.includes(skill.trim())) {
      updateCardData('skills', [...cardData.skills, skill.trim()]);
    }
  };

  const handleSkillRemove = (skillToRemove: string) => {
    updateCardData('skills', cardData.skills.filter(skill => skill !== skillToRemove));
  };

  const handleDownload = () => {
    if (!cardData.name && !cardData.email) {
      toast.error('Please fill in at least name and email to download');
      return;
    }
    
    const cardContent = `Digital Business Card
    
Name: ${cardData.name}
Title: ${cardData.title}
Company: ${cardData.company}
Email: ${cardData.email}
Phone: ${cardData.phone}
Website: ${cardData.website}
Address: ${cardData.address}
Bio: ${cardData.bio}
Skills: ${cardData.skills.join(', ')}

Social Media:
LinkedIn: ${cardData.linkedin}
Twitter: ${cardData.twitter}
GitHub: ${cardData.github}
Instagram: ${cardData.instagram}`;

    const element = document.createElement('a');
    const file = new Blob([cardContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${cardData.name || 'business-card'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Card downloaded successfully!');
  };

  const activeCard = useMemo(() => (isGenerated && generatedCard ? generatedCard : cardData), [cardData, generatedCard, isGenerated]);

  const validateCard = (data: CardData) => {
    if (!data.name.trim()) return 'Name is required';
    if (!data.phone.trim()) return 'Phone is required';
    if (!data.email.trim()) return 'Email is required';
    if (!data.company.trim()) return 'Company name is required';
    if (!data.website.trim()) return 'Website is required';
    if (!data.profileImage) return 'Profile image is required';
    return null;
  };

  const handleGenerateCard = async () => {
    const err = validateCard(cardData);
    if (err) {
      toast.error(err);
      return;
    }

    setIsGenerating(true);
    setIsGenerated(false);
    setGeneratedCard(null);

    // Small delay so skeleton/animation is visible (premium feel)
    window.setTimeout(() => {
      setGeneratedCard({ ...cardData });
      setIsGenerated(true);
      setIsGenerating(false);
      toast.success('Card generated!');
    }, 450);
  };

  const downloadCardAsPNG = async () => {
    const cardElement = document.querySelector('[data-card-preview]') as HTMLElement | null;
    if (!cardElement) {
      toast.error('Card preview not found');
      return;
    }
    try {
      const canvas = await html2canvas(cardElement, { scale: 3, useCORS: true, backgroundColor: null });
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${activeCard.name || 'digital-card'}.png`;
      link.href = url;
      link.click();
      toast.success('Downloaded PNG!');
    } catch (e) {
      console.error(e);
      toast.error('Failed to download PNG');
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 p-4 pt-20">
        <div className="max-w-7xl mx-auto pt-8">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 animate-fade-in bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Digital Card Creator
            </h1>
            <p className="text-gray-600 animate-fade-in">Create a modern, beautiful digital card in minutes</p>
          </div>
          <div className="animate-slide-in-right">
            <BackButton to="/" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Creator Panel */}
          <div className="space-y-6 animate-slide-in-right">
            <Tabs defaultValue="content" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="content" className="hover:scale-105 transition-transform">Content</TabsTrigger>
                <TabsTrigger value="design" className="hover:scale-105 transition-transform">Design</TabsTrigger>
                <TabsTrigger value="advanced" className="hover:scale-105 transition-transform">Advanced</TabsTrigger>
                <TabsTrigger value="export" className="hover:scale-105 transition-transform">Export</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-4">
                <Card className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={cardData.name}
                          onChange={(e) => updateCardData('name', e.target.value)}
                          placeholder="John Doe"
                          className="transition-all duration-200 focus:scale-105"
                        />
                      </div>
                      <div>
                        <Label htmlFor="title">Job Title</Label>
                        <Input
                          id="title"
                          value={cardData.title}
                          onChange={(e) => updateCardData('title', e.target.value)}
                          placeholder="Senior Developer"
                          className="transition-all duration-200 focus:scale-105"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        value={cardData.company}
                        onChange={(e) => updateCardData('company', e.target.value)}
                        placeholder="Tech Innovations Inc."
                        className="transition-all duration-200 focus:scale-105"
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={cardData.bio}
                        onChange={(e) => updateCardData('bio', e.target.value)}
                        placeholder="Brief description about yourself..."
                        rows={3}
                        className="transition-all duration-200 focus:scale-105"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={cardData.email}
                          onChange={(e) => updateCardData('email', e.target.value)}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={cardData.phone}
                          onChange={(e) => updateCardData('phone', e.target.value)}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={cardData.website}
                        onChange={(e) => updateCardData('website', e.target.value)}
                        placeholder="www.johndoe.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={cardData.address}
                        onChange={(e) => updateCardData('address', e.target.value)}
                        placeholder="123 Main St, City, State 12345"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Social Media</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="linkedin">LinkedIn</Label>
                        <Input
                          id="linkedin"
                          value={cardData.linkedin}
                          onChange={(e) => updateCardData('linkedin', e.target.value)}
                          placeholder="linkedin.com/in/johndoe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="twitter">Twitter</Label>
                        <Input
                          id="twitter"
                          value={cardData.twitter}
                          onChange={(e) => updateCardData('twitter', e.target.value)}
                          placeholder="@johndoe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="github">GitHub</Label>
                        <Input
                          id="github"
                          value={cardData.github}
                          onChange={(e) => updateCardData('github', e.target.value)}
                          placeholder="github.com/johndoe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="instagram">Instagram</Label>
                        <Input
                          id="instagram"
                          value={cardData.instagram}
                          onChange={(e) => updateCardData('instagram', e.target.value)}
                          placeholder="@johndoe"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="design">
                <div className="space-y-4">
                  <TemplateSelector
                    selectedTemplate={cardData.template}
                    onTemplateChange={(template) => updateCardData('template', template)}
                  />
                  <CustomizationPanel
                    cardData={cardData}
                    onUpdate={updateCardData}
                  />
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                <Card className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle>Skills & Expertise</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <Label>Add Skills</Label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="e.g., React, TypeScript, Design"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleSkillAdd(e.currentTarget.value);
                                e.currentTarget.value = '';
                              }
                            }}
                            className="transition-all duration-200 focus:scale-105"
                          />
                          <Button 
                            onClick={(e) => {
                              const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                              handleSkillAdd(input.value);
                              input.value = '';
                            }}
                            className="hover:scale-105 transition-transform"
                          >
                            Add
                          </Button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cardData.skills.map((skill, index) => (
                          <div
                            key={index}
                            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2 hover:scale-105 transition-transform"
                          >
                            {skill}
                            <button
                              onClick={() => handleSkillRemove(skill)}
                              className="text-blue-600 hover:text-red-600 transition-colors"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Additional Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select value={cardData.timezone} onValueChange={(value) => updateCardData('timezone', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select timezone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTC">UTC</SelectItem>
                          <SelectItem value="EST">EST (Eastern)</SelectItem>
                          <SelectItem value="PST">PST (Pacific)</SelectItem>
                          <SelectItem value="IST">IST (India)</SelectItem>
                          <SelectItem value="GMT">GMT (London)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="export">
                <ExportOptions cardData={cardData} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Preview Panel */}
          <div className="lg:sticky lg:top-4 animate-slide-in-right">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2">
                  <span>{isGenerated ? 'Final Card' : 'Live Preview'}</span>
                  {isGenerated && (
                    <span className="text-xs font-normal text-gray-500">Ready to download</span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AnimatePresence mode="wait">
                  {isGenerating ? (
                    <motion.div
                      key="generating"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="h-48 rounded-xl bg-white/60 animate-pulse" />
                      <div className="h-10 rounded-lg bg-white/60 animate-pulse" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <CardPreview cardData={activeCard} />
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="mt-6 flex gap-2">
                  <Button
                    onClick={handleGenerateCard}
                    disabled={isGenerating}
                    className="flex-1 transition-all duration-200"
                  >
                    Generate Card
                  </Button>
                  <Button
                    onClick={downloadCardAsPNG}
                    variant="outline"
                    disabled={!isGenerated || isGenerating}
                    className="flex-1 hover:scale-105 transition-all duration-200"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    PNG
                  </Button>
                </div>
                <div className="mt-2 flex gap-2">
                  <Button onClick={handleDownload} variant="ghost" className="flex-1">
                    Download text
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default CardCreator;
