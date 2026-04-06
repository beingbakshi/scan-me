import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CardData } from '@/pages/CardCreator';
import { Mail, Phone, Globe, MapPin, Linkedin, Twitter, Github, Instagram, Clock } from 'lucide-react';

interface CardPreviewProps {
  cardData: CardData;
}

const CardPreview: React.FC<CardPreviewProps> = ({ cardData }) => {
  const getTemplateStyles = () => {
    const radius = Math.max(0, Math.min(32, cardData.borderRadius ?? 16));
    const overlay = Math.max(0, Math.min(80, cardData.backgroundOverlay ?? 25)) / 100;
    const fit = cardData.backgroundImageFit ?? 'cover';
    const backgroundSize = fit === 'stretch' ? '100% 100%' : fit;

    const baseStyles = {
      fontFamily: cardData.customFont,
      transition: cardData.animations ? 'all 0.3s ease' : 'none',
      borderRadius: `${radius}px`,
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize
    };

    const backgroundImageLayer = cardData.backgroundImage
      ? `linear-gradient(rgba(0,0,0,${overlay}), rgba(0,0,0,${overlay})), url(${cardData.backgroundImage})`
      : undefined;

    switch (cardData.template) {
      case 'modern':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? `linear-gradient(135deg, ${cardData.customColors.primary}, ${cardData.customColors.secondary})`,
          color: 'white',
          boxShadow: `0 20px 40px ${cardData.customColors.primary}20`
        };
      case 'minimalist':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? (cardData.theme === 'dark' ? '#0F172A' : 'white'),
          color: cardData.theme === 'dark' ? 'white' : '#1F2937',
          border: `2px solid ${cardData.customColors.primary}30`,
          boxShadow: `0 0 20px ${cardData.customColors.primary}20`
        };
      case 'corporate':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? `linear-gradient(135deg, ${cardData.customColors.secondary}, #1F2937)`,
          color: 'white'
        };
      case 'creative':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? `linear-gradient(45deg, ${cardData.customColors.primary}, ${cardData.customColors.accent}, #8B5CF6)`,
          color: 'white'
        };
      case 'neon':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? '#000000',
          color: '#00FF00',
          border: `2px solid ${cardData.customColors.primary}`,
          boxShadow: `0 0 20px ${cardData.customColors.primary}, inset 0 0 20px ${cardData.customColors.primary}20`
        };
      case 'glass':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          color: 'white'
        };
      case 'retro':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? `linear-gradient(180deg, ${cardData.customColors.primary}, ${cardData.customColors.accent}, ${cardData.customColors.secondary})`,
          color: 'white',
          textShadow: '2px 2px 0px rgba(0,0,0,0.3)',
          border: '3px solid white',
          borderRadius: '0px'
        };
      case 'gradient-mesh':
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? `radial-gradient(at 0% 0%, ${cardData.customColors.primary} 0px, transparent 50%),
                       radial-gradient(at 100% 0%, ${cardData.customColors.secondary} 0px, transparent 50%),
                       radial-gradient(at 100% 100%, ${cardData.customColors.accent} 0px, transparent 50%)`,
          backgroundColor: '#ffffff',
          color: '#1F2937'
        };
      default:
        return {
          ...baseStyles,
          background: backgroundImageLayer ?? 'white',
          color: '#1F2937'
        };
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'linkedin': return <Linkedin className="w-4 h-4" />;
      case 'twitter': return <Twitter className="w-4 h-4" />;
      case 'github': return <Github className="w-4 h-4" />;
      case 'instagram': return <Instagram className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card 
        data-card-preview
        className={`p-6 shadow-lg transition-all duration-300 ${cardData.animations ? 'hover:scale-105' : ''}`}
        style={getTemplateStyles()}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1">
              {cardData.name || 'Your Name'}
            </h3>
            <p className="text-sm opacity-90 mb-2">
              {cardData.title || 'Job Title'}
            </p>
            <p className="text-sm opacity-80 mb-2">
              {cardData.company || 'Company Name'}
            </p>
            {cardData.showBio && cardData.bio && (
              <p className="text-xs opacity-70 mb-3 leading-relaxed">
                {cardData.bio}
              </p>
            )}
          </div>
          {cardData.profileImage && (
            <div className="w-16 h-16 rounded-full bg-gray-300 flex-shrink-0 ml-4 overflow-hidden">
              <img
                src={cardData.profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
        
        <div className="space-y-2 text-sm mb-4">
          {cardData.email && (
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              <span>{cardData.email}</span>
            </div>
          )}
          {cardData.phone && (
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              <span>{cardData.phone}</span>
            </div>
          )}
          {cardData.website && (
            <div className="flex items-center">
              <Globe className="w-4 h-4 mr-2" />
              <span>{cardData.website}</span>
            </div>
          )}
          {cardData.address && (
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              <span>{cardData.address}</span>
            </div>
          )}
          {cardData.timezone && (
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              <span>{cardData.timezone}</span>
            </div>
          )}
        </div>

        {/* Social Media Links */}
        {cardData.showSocial && (
          <div className="flex gap-3 mb-4">
            {cardData.linkedin && (
              <div className="flex items-center text-xs opacity-80">
                <Linkedin className="w-4 h-4 mr-1" />
                <span>LinkedIn</span>
              </div>
            )}
            {cardData.twitter && (
              <div className="flex items-center text-xs opacity-80">
                <Twitter className="w-4 h-4 mr-1" />
                <span>Twitter</span>
              </div>
            )}
            {cardData.github && (
              <div className="flex items-center text-xs opacity-80">
                <Github className="w-4 h-4 mr-1" />
                <span>GitHub</span>
              </div>
            )}
            {cardData.instagram && (
              <div className="flex items-center text-xs opacity-80">
                <Instagram className="w-4 h-4 mr-1" />
                <span>Instagram</span>
              </div>
            )}
          </div>
        )}

        {/* Skills */}
        {cardData.showSkills && cardData.skills.length > 0 && (
          <div className="mb-4">
            <p className="text-xs opacity-70 mb-2">Skills</p>
            <div className="flex flex-wrap gap-1">
              {cardData.skills.slice(0, 6).map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="text-xs px-2 py-1"
                  style={{ 
                    backgroundColor: `${cardData.customColors.accent}20`,
                    color: cardData.customColors.accent 
                  }}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {cardData.companyLogo && (
          <div className="mt-4 pt-4 border-t border-white/20">
            <img
              src={cardData.companyLogo}
              alt="Company Logo"
              className="h-8 object-contain"
            />
          </div>
        )}
      </Card>
    </div>
  );
};

export default CardPreview;
