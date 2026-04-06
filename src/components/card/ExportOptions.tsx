
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CardData } from '@/pages/CardCreator';
import { Download, FileText, Image } from 'lucide-react';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ExportOptionsProps {
  cardData: CardData;
}

const ExportOptions: React.FC<ExportOptionsProps> = ({ cardData }) => {
  const downloadAsPDF = async () => {
    if (!cardData.name && !cardData.email) {
      toast.error('Please fill in at least name and email to download');
      return;
    }

    try {
      const cardElement = document.querySelector('[data-card-preview]') as HTMLElement;
      if (!cardElement) {
        toast.error('Card preview not found');
        return;
      }

      const canvas = await html2canvas(cardElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 85;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const x = (210 - imgWidth) / 2;
      const y = 30;

      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
      pdf.save(`${cardData.name || 'business-card'}.pdf`);
      toast.success('Card downloaded as PDF!');
    } catch (error) {
      toast.error('Failed to download PDF');
      console.error(error);
    }
  };

  const downloadAsJPG = async () => {
    if (!cardData.name && !cardData.email) {
      toast.error('Please fill in at least name and email to download');
      return;
    }

    try {
      const cardElement = document.querySelector('[data-card-preview]') as HTMLElement;
      if (!cardElement) {
        toast.error('Card preview not found');
        return;
      }

      const canvas = await html2canvas(cardElement, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff'
      });

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = `${cardData.name || 'business-card'}.jpg`;
          link.href = url;
          link.click();
          URL.revokeObjectURL(url);
          toast.success('Card downloaded as JPG!');
        }
      }, 'image/jpeg', 0.9);
    } catch (error) {
      toast.error('Failed to download JPG');
      console.error(error);
    }
  };

  const downloadAsVCard = () => {
    if (!cardData.name && !cardData.email) {
      toast.error('Please fill in at least name and email to download vCard');
      return;
    }

    const vCardContent = `BEGIN:VCARD
VERSION:3.0
FN:${cardData.name}
ORG:${cardData.company}
TITLE:${cardData.title}
TEL:${cardData.phone}
EMAIL:${cardData.email}
URL:${cardData.website}
ADR:${cardData.address}
NOTE:${cardData.bio}
END:VCARD`;

    const element = document.createElement('a');
    const file = new Blob([vCardContent], { type: 'text/vcard' });
    element.href = URL.createObjectURL(file);
    element.download = `${cardData.name || 'contact'}.vcf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('vCard downloaded successfully!');
  };

  return (
    <div className="space-y-4">
      <Card className="hover:shadow-lg transition-all duration-300 animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Download Options
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button onClick={downloadAsPDF} className="w-full hover:scale-105 transition-all duration-200">
            <FileText className="w-4 h-4 mr-2" />
            Download as PDF
          </Button>
          <Button onClick={downloadAsJPG} variant="outline" className="w-full hover:scale-105 transition-all duration-200">
            <Image className="w-4 h-4 mr-2" />
            Download as JPG
          </Button>
          <Button onClick={downloadAsVCard} variant="outline" className="w-full hover:scale-105 transition-all duration-200">
            <FileText className="w-4 h-4 mr-2" />
            Download as vCard (.vcf)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExportOptions;
