
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateChange: (template: string) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplate,
  onTemplateChange
}) => {
  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and professional',
      preview: 'bg-gradient-to-r from-blue-500 to-purple-600'
    },
    {
      id: 'minimalist',
      name: 'Minimalist',
      description: 'Simple and elegant',
      preview: 'bg-gray-100 border-2 border-gray-300'
    },
    {
      id: 'corporate',
      name: 'Corporate',
      description: 'Professional business style',
      preview: 'bg-gradient-to-br from-gray-700 to-gray-900'
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Colorful and artistic',
      preview: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500'
    },
    {
      id: 'neon',
      name: 'Neon',
      description: 'Bright cyberpunk style',
      preview: 'bg-black border-2 border-green-500 shadow-[0_0_10px_rgba(0,255,0,0.5)]'
    },
    {
      id: 'glass',
      name: 'Glassmorphism',
      description: 'Modern frosted glass effect',
      preview: 'bg-white/30 backdrop-blur-md border border-white/40'
    },
    {
      id: 'retro',
      name: 'Retro 80s',
      description: 'Vaporwave inspired aesthetic',
      preview: 'bg-gradient-to-b from-purple-700 via-pink-600 to-orange-500'
    },
    {
      id: 'gradient-mesh',
      name: 'Gradient Mesh',
      description: 'Soft flowing colors',
      preview: 'bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300'
    }
  ];

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Choose Template</h3>
        <div className="grid grid-cols-2 gap-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`cursor-pointer rounded-lg p-4 border-2 transition-all ${
                selectedTemplate === template.id
                  ? 'border-blue-500 bg-blue-50 shadow-lg'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}
              onClick={() => onTemplateChange(template.id)}
            >
              <div className={`w-full h-20 rounded-md mb-3 ${template.preview}`}></div>
              <h4 className="font-medium text-sm">{template.name}</h4>
              <p className="text-xs text-gray-500 mt-1">{template.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TemplateSelector;
