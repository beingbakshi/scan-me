import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { QRData } from '@/pages/QRGenerator';

interface QRCustomizationProps {
  customization: QRData['customization'];
  onUpdate: (field: keyof QRData['customization'], value: unknown) => void;
}

const QRCustomization: React.FC<QRCustomizationProps> = ({ customization, onUpdate }) => {
  return (
    <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader className="bg-gradient-to-r from-indigo-500 to-fuchsia-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          Customize QR
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 p-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="qr-size">Size (pixels)</Label>
            <Input
              id="qr-size"
              type="number"
              min="128"
              max="1024"
              value={customization.size}
              onChange={(e) => onUpdate('size', parseInt(e.target.value))}
              className="mt-2 transition-all duration-200 focus:scale-[1.01] border-2 focus:border-indigo-400 rounded-lg"
            />
          </div>
          <div>
            <Label htmlFor="qr-margin">Quiet Zone (Margin)</Label>
            <Input
              id="qr-margin"
              type="number"
              min="0"
              max="10"
              value={customization.margin}
              onChange={(e) => onUpdate('margin', parseInt(e.target.value))}
              className="mt-2 transition-all duration-200 focus:scale-[1.01] border-2 focus:border-indigo-400 rounded-lg"
            />
          </div>
        </div>

        <div>
          <Label className="text-gray-700 font-medium">Error Correction</Label>
          <Select
            value={customization.errorCorrectionLevel}
            onValueChange={(v) => onUpdate('errorCorrectionLevel', v as QRData['customization']['errorCorrectionLevel'])}
          >
            <SelectTrigger className="mt-2 border-2 focus:border-indigo-400 rounded-lg bg-white/90">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="L">L (7%)</SelectItem>
              <SelectItem value="M">M (15%)</SelectItem>
              <SelectItem value="Q">Q (25%)</SelectItem>
              <SelectItem value="H">H (30%)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="qr-color">Foreground Color</Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="qr-color"
                type="color"
                value={customization.color}
                onChange={(e) => onUpdate('color', e.target.value)}
                className="w-12 h-10 p-0 border-0"
              />
              <Input
                value={customization.color}
                onChange={(e) => onUpdate('color', e.target.value)}
                className="flex-1 text-xs border-2 rounded-lg"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="qr-bg-color">Background Color</Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="qr-bg-color"
                type="color"
                value={customization.backgroundColor}
                onChange={(e) => onUpdate('backgroundColor', e.target.value)}
                className="w-12 h-10 p-0 border-0"
              />
              <Input
                value={customization.backgroundColor}
                onChange={(e) => onUpdate('backgroundColor', e.target.value)}
                className="flex-1 text-xs border-2 rounded-lg"
              />
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="qr-logo">Logo (optional)</Label>
          <Input
            id="qr-logo"
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                  onUpdate('logo', ev.target?.result);
                };
                reader.readAsDataURL(file);
              }
            }}
            className="mt-2 border-2 rounded-lg bg-white/90"
          />
        </div>

        {customization.logo && (
          <div>
            <Label htmlFor="logo-size">Logo Size (%)</Label>
            <Input
              id="logo-size"
              type="number"
              min="10"
              max="50"
              value={customization.logoSize}
              onChange={(e) => onUpdate('logoSize', parseInt(e.target.value))}
              className="mt-2 transition-all duration-200 focus:scale-[1.01] border-2 focus:border-indigo-400 rounded-lg"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QRCustomization;
