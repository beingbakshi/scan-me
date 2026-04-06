import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { CardData } from '@/pages/CardCreator';
import { Briefcase, GraduationCap, Palette, Stethoscope, Type, Wrench, Image, Sparkles, Brush, Scale, Building2, Camera, Megaphone, BookOpen } from 'lucide-react';

interface CustomizationPanelProps {
  cardData: CardData;
  onUpdate: (field: keyof CardData, value: unknown) => void;
}

const CustomizationPanel: React.FC<CustomizationPanelProps> = ({ cardData, onUpdate }) => {
  const professionThemes: Array<{
    id: CardData['professionTheme'];
    name: string;
    description: string;
    icon: React.ReactNode;
    template: string;
    theme: CardData['theme'];
    font: string;
    colors: CardData['customColors'];
  }> = [
    {
      id: 'business',
      name: 'Business',
      description: 'Clean, corporate, confident',
      icon: <Briefcase className="w-4 h-4" />,
      template: 'corporate',
      theme: 'dark',
      font: 'Montserrat',
      colors: { primary: '#2563EB', secondary: '#0F172A', accent: '#06B6D4' }
    },
    {
      id: 'student',
      name: 'Student',
      description: 'Friendly, modern, bright',
      icon: <GraduationCap className="w-4 h-4" />,
      template: 'modern',
      theme: 'light',
      font: 'Inter',
      colors: { primary: '#7C3AED', secondary: '#111827', accent: '#22C55E' }
    },
    {
      id: 'doctor',
      name: 'Doctor',
      description: 'Calm, trustworthy, medical',
      icon: <Stethoscope className="w-4 h-4" />,
      template: 'minimalist',
      theme: 'light',
      font: 'Roboto',
      colors: { primary: '#0EA5E9', secondary: '#0F172A', accent: '#14B8A6' }
    },
    {
      id: 'engineer',
      name: 'Engineer',
      description: 'Technical, sharp, minimal',
      icon: <Wrench className="w-4 h-4" />,
      template: 'glass',
      theme: 'dark',
      font: 'Exo 2',
      colors: { primary: '#22C55E', secondary: '#0B1220', accent: '#60A5FA' }
    },
    {
      id: 'designer',
      name: 'Designer',
      description: 'Creative, bold, colorful',
      icon: <Brush className="w-4 h-4" />,
      template: 'creative',
      theme: 'gradient',
      font: 'Poppins',
      colors: { primary: '#EC4899', secondary: '#4F46E5', accent: '#F59E0B' }
    },
    {
      id: 'lawyer',
      name: 'Lawyer',
      description: 'Premium, formal, composed',
      icon: <Scale className="w-4 h-4" />,
      template: 'corporate',
      theme: 'dark',
      font: 'Playfair Display',
      colors: { primary: '#D4AF37', secondary: '#111827', accent: '#60A5FA' }
    },
    {
      id: 'teacher',
      name: 'Teacher',
      description: 'Warm, readable, approachable',
      icon: <BookOpen className="w-4 h-4" />,
      template: 'minimalist',
      theme: 'light',
      font: 'Roboto',
      colors: { primary: '#F97316', secondary: '#0F172A', accent: '#22C55E' }
    },
    {
      id: 'real-estate',
      name: 'Real Estate',
      description: 'Modern, trustworthy, strong',
      icon: <Building2 className="w-4 h-4" />,
      template: 'modern',
      theme: 'light',
      font: 'Montserrat',
      colors: { primary: '#0EA5E9', secondary: '#0F172A', accent: '#10B981' }
    },
    {
      id: 'photographer',
      name: 'Photographer',
      description: 'Minimal, high-contrast, sleek',
      icon: <Camera className="w-4 h-4" />,
      template: 'neon',
      theme: 'dark',
      font: 'Rajdhani',
      colors: { primary: '#A855F7', secondary: '#000000', accent: '#22C55E' }
    },
    {
      id: 'marketing',
      name: 'Marketing',
      description: 'Energetic, modern, punchy',
      icon: <Megaphone className="w-4 h-4" />,
      template: 'gradient-mesh',
      theme: 'gradient',
      font: 'Inter',
      colors: { primary: '#3B82F6', secondary: '#111827', accent: '#EF4444' }
    }
  ];

  const applyProfessionTheme = (themeId: CardData['professionTheme']) => {
    const preset = professionThemes.find(t => t.id === themeId);
    if (!preset) return;
    onUpdate('professionTheme', preset.id);
    onUpdate('template', preset.template);
    onUpdate('theme', preset.theme);
    onUpdate('customFont', preset.font);
    onUpdate('customColors', preset.colors);
  };

  const handleColorChange = (colorType: keyof CardData['customColors'], value: string) => {
    onUpdate('customColors', {
      ...cardData.customColors,
      [colorType]: value
    });
  };

  const fonts = [
    'Inter',
    'Roboto',
    'Poppins',
    'Montserrat',
    'Playfair Display',
    'Orbitron',
    'Rajdhani',
    'Exo 2'
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-slate-50 to-indigo-50 border-indigo-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-indigo-900 flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Profession Theme
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">Preset</Label>
            <Select value={cardData.professionTheme} onValueChange={(value) => applyProfessionTheme(value as CardData['professionTheme'])}>
              <SelectTrigger className="bg-white/80 border-indigo-200 focus:border-indigo-400 h-12">
                <SelectValue placeholder="Select a theme" />
              </SelectTrigger>
              <SelectContent className="bg-white border-indigo-200">
                {professionThemes.map((t) => (
                  <SelectItem key={t.id} value={t.id} className="hover:bg-indigo-50">
                    <div className="flex items-center gap-2">
                      {t.icon}
                      <div className="flex flex-col">
                        <span className="font-medium">{t.name}</span>
                        <span className="text-xs text-gray-500">{t.description}</span>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-purple-800 flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Color Palette
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            {[
              { key: 'primary', label: 'Primary Color', description: 'Main brand color' },
              { key: 'secondary', label: 'Secondary Color', description: 'Supporting color' },
              { key: 'accent', label: 'Accent Color', description: 'Highlight color' }
            ].map(({ key, label, description }) => (
              <div key={key} className="group">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <Label className="text-sm font-semibold text-gray-700">{label}</Label>
                    <p className="text-xs text-gray-500">{description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/70 rounded-lg border border-purple-100">
                  <Input
                    type="color"
                    value={cardData.customColors[key as keyof CardData['customColors']]}
                    onChange={(e) => handleColorChange(key as keyof CardData['customColors'], e.target.value)}
                    className="w-16 h-12 p-1 border-2 border-white shadow-lg rounded-lg cursor-pointer hover:scale-105 transition-transform"
                  />
                  <Input
                    value={cardData.customColors[key as keyof CardData['customColors']]}
                    onChange={(e) => handleColorChange(key as keyof CardData['customColors'], e.target.value)}
                    className="flex-1 bg-white/80 border-purple-200 focus:border-purple-400 focus:ring-purple-400/20"
                    placeholder="#000000"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-blue-800 flex items-center gap-2">
            <Type className="w-5 h-5" />
            Typography
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">Font Family</Label>
            <Select value={cardData.customFont} onValueChange={(value) => onUpdate('customFont', value)}>
              <SelectTrigger className="bg-white/80 border-blue-200 focus:border-blue-400 h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-blue-200">
                {fonts.map((font) => (
                  <SelectItem key={font} value={font} className="hover:bg-blue-50">
                    <span style={{ fontFamily: font }}>{font}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">Theme Style</Label>
            <Select value={cardData.theme} onValueChange={(value: CardData['theme']) => onUpdate('theme', value)}>
              <SelectTrigger className="bg-white/80 border-blue-200 focus:border-blue-400 h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-blue-200">
                <SelectItem value="light" className="hover:bg-blue-50">Light</SelectItem>
                <SelectItem value="dark" className="hover:bg-blue-50">Dark</SelectItem>
                <SelectItem value="gradient" className="hover:bg-blue-50">Gradient</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-green-800 flex items-center gap-2">
            <Image className="w-5 h-5" />
            Media Assets
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="group">
              <Label className="text-sm font-semibold text-gray-700 mb-2 block">Card Background Image</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      onUpdate('backgroundImage', ev.target?.result);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="bg-white/80 border-green-200 focus:border-green-400 file:bg-green-600 file:text-white file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-4 file:hover:bg-green-700 file:transition-colors"
              />
              <Input
                value={cardData.backgroundImage || ''}
                onChange={(e) => onUpdate('backgroundImage', e.target.value)}
                placeholder="https://... (website / Drive / OneDrive public image URL)"
                className="mt-2 bg-white/80 border-green-200 focus:border-green-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Background Fit</Label>
                <Select value={cardData.backgroundImageFit} onValueChange={(v) => onUpdate('backgroundImageFit', v)}>
                  <SelectTrigger className="bg-white/80 border-green-200 focus:border-green-400 h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-green-200">
                    <SelectItem value="cover">Cover</SelectItem>
                    <SelectItem value="contain">Contain</SelectItem>
                    <SelectItem value="stretch">Stretch</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Overlay (%)</Label>
                <div className="grid grid-cols-3 gap-3 items-center">
                  <Input
                    type="range"
                    min={0}
                    max={80}
                    value={cardData.backgroundOverlay}
                    onChange={(e) => onUpdate('backgroundOverlay', parseInt(e.target.value))}
                    className="col-span-2"
                  />
                  <Input
                    type="number"
                    min={0}
                    max={80}
                    value={cardData.backgroundOverlay}
                    onChange={(e) => onUpdate('backgroundOverlay', parseInt(e.target.value))}
                    className="bg-white/80"
                  />
                </div>
              </div>
            </div>

            <div className="group">
              <Label className="text-sm font-semibold text-gray-700 mb-2 block">Profile Image</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      onUpdate('profileImage', ev.target?.result);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="bg-white/80 border-green-200 focus:border-green-400 file:bg-green-500 file:text-white file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-4 file:hover:bg-green-600 file:transition-colors"
              />
            </div>

            <div className="group">
              <Label className="text-sm font-semibold text-gray-700 mb-2 block">Company Logo</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      onUpdate('companyLogo', ev.target?.result);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="bg-white/80 border-green-200 focus:border-green-400 file:bg-green-500 file:text-white file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-4 file:hover:bg-green-600 file:transition-colors"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="text-amber-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Effects & Layout
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/70 rounded-lg border border-amber-100">
              <div>
                <Label className="text-sm font-semibold text-gray-700">Enable Animations</Label>
                <p className="text-xs text-gray-500 mt-1">Add smooth transitions and hover effects</p>
              </div>
              <Switch
                checked={cardData.animations}
                onCheckedChange={(checked) => onUpdate('animations', checked)}
                className="data-[state=checked]:bg-amber-500"
              />
            </div>

            <div className="p-4 bg-white/70 rounded-lg border border-amber-100 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Show Bio</Label>
                  <p className="text-xs text-gray-500 mt-1">Toggle the bio/summary line</p>
                </div>
                <Switch checked={cardData.showBio} onCheckedChange={(v) => onUpdate('showBio', v)} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Show Skills</Label>
                  <p className="text-xs text-gray-500 mt-1">Display skill badges section</p>
                </div>
                <Switch checked={cardData.showSkills} onCheckedChange={(v) => onUpdate('showSkills', v)} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Show Social</Label>
                  <p className="text-xs text-gray-500 mt-1">Display social label row</p>
                </div>
                <Switch checked={cardData.showSocial} onCheckedChange={(v) => onUpdate('showSocial', v)} />
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Corner Radius</Label>
                <div className="grid grid-cols-3 gap-3 items-center">
                  <Input
                    type="range"
                    min={0}
                    max={32}
                    value={cardData.borderRadius}
                    onChange={(e) => onUpdate('borderRadius', parseInt(e.target.value))}
                    className="col-span-2"
                  />
                  <Input
                    type="number"
                    min={0}
                    max={32}
                    value={cardData.borderRadius}
                    onChange={(e) => onUpdate('borderRadius', parseInt(e.target.value))}
                    className="bg-white/80"
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomizationPanel;
