
import React, { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QRData } from '@/pages/QRGenerator';
import QRCode from 'qrcode';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

interface QRCodeDisplayProps {
  qrData: QRData;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ qrData }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const socialPlatforms: Array<{ id: QRData['social']['platform']; label: string }> = [
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'instagram', label: 'Instagram' },
    { id: 'twitter', label: 'Twitter' },
    { id: 'youtube', label: 'YouTube' },
    { id: 'facebook', label: 'Facebook' },
    { id: 'tiktok', label: 'TikTok' }
  ];

  const socialBrand = (platform: QRData['social']['platform']) => {
    switch (platform) {
      case 'linkedin':
        return { label: 'LinkedIn', className: 'bg-[#0A66C2] text-white', bg: '#0A66C2', fg: '#FFFFFF', short: 'in', icon: <Linkedin className="w-4 h-4" /> };
      case 'instagram':
        return { label: 'Instagram', className: 'bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white', bg: '#dd2a7b', fg: '#FFFFFF', short: 'IG', icon: <Instagram className="w-4 h-4" /> };
      case 'twitter':
        return { label: 'X / Twitter', className: 'bg-black text-white', bg: '#000000', fg: '#FFFFFF', short: 'X', icon: <Twitter className="w-4 h-4" /> };
      case 'youtube':
        return { label: 'YouTube', className: 'bg-[#FF0000] text-white', bg: '#FF0000', fg: '#FFFFFF', short: 'YT', icon: <Youtube className="w-4 h-4" /> };
      case 'facebook':
        return { label: 'Facebook', className: 'bg-[#1877F2] text-white', bg: '#1877F2', fg: '#FFFFFF', short: 'f', icon: <Facebook className="w-4 h-4" /> };
      case 'tiktok':
        return { label: 'TikTok', className: 'bg-black text-white', bg: '#000000', fg: '#FFFFFF', short: 'TT', icon: <span className="text-[10px] font-semibold leading-none">TT</span> };
      default:
        return { label: 'Social', className: 'bg-gray-900 text-white', bg: '#111827', fg: '#FFFFFF', short: 'S', icon: null };
    }
  };

  const roundedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    const radius = Math.max(0, Math.min(r, Math.min(w, h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  };

  const downloadSocialPNG = () => {
    if (!canvasRef.current) return;
    const qrCanvas = canvasRef.current;
    const qrW = qrCanvas.width;
    const qrH = qrCanvas.height;

    const padding = 24;
    const badgeH = 52;
    const gap = 16;

    const outW = qrW + padding * 2;
    const outH = qrH + padding * 2 + gap + badgeH;

    const out = document.createElement('canvas');
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    // background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, outW, outH);

    // QR background block (match customization)
    const qrBgX = padding - 8;
    const qrBgY = padding - 8;
    const qrBgW = qrW + 16;
    const qrBgH = qrH + 16;
    ctx.fillStyle = qrData.customization.backgroundColor || '#FFFFFF';
    roundedRect(ctx, qrBgX, qrBgY, qrBgW, qrBgH, 16);
    ctx.fill();

    // QR image (already contains logo if set)
    ctx.drawImage(qrCanvas, padding, padding);

    // badge
    const brand = socialBrand(qrData.social.platform);
    const badgeW = Math.min(outW - padding * 2, 260);
    const badgeX = (outW - badgeW) / 2;
    const badgeY = padding + qrH + gap;

    // badge background
    ctx.fillStyle = brand.bg;
    roundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 999);
    ctx.fill();

    // icon circle
    const iconSize = 34;
    const iconX = badgeX + 10;
    const iconY = badgeY + (badgeH - iconSize) / 2;
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    roundedRect(ctx, iconX, iconY, iconSize, iconSize, 12);
    ctx.fill();

    // icon text (simple, reliable)
    ctx.fillStyle = brand.fg;
    ctx.font = 'bold 14px system-ui, -apple-system, Segoe UI, Roboto, Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(brand.short, iconX + iconSize / 2, badgeY + badgeH / 2);

    // label
    ctx.fillStyle = brand.fg;
    ctx.font = '600 15px system-ui, -apple-system, Segoe UI, Roboto, Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(brand.label, iconX + iconSize + 10, badgeY + badgeH / 2);

    const url = out.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'qrcode-social.png';
    link.href = url;
    link.click();
  };

  const downloadSocialSVG = async () => {
    const brand = socialBrand(qrData.social.platform);
    const qrSvg = await QRCode.toString(qrData.content, {
      type: 'svg',
      width: qrData.customization.size,
      margin: Math.max(0, Math.min(10, qrData.customization.margin ?? 2)),
      errorCorrectionLevel: qrData.customization.logo ? 'H' : qrData.customization.errorCorrectionLevel,
      color: {
        dark: qrData.customization.color,
        light: qrData.customization.backgroundColor
      }
    });

    // Wrap QR svg + a simple badge (text-based icon) into one SVG file.
    const qrSize = qrData.customization.size;
    const padding = 24;
    const gap = 16;
    const badgeH = 52;
    const outW = qrSize + padding * 2;
    const outH = qrSize + padding * 2 + gap + badgeH;
    const badgeW = Math.min(outW - padding * 2, 260);
    const badgeX = (outW - badgeW) / 2;
    const badgeY = padding + qrSize + gap;

    const wrapped = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="0 0 ${outW} ${outH}">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <g transform="translate(${padding}, ${padding})">
    ${qrSvg.replace(/<\?xml[^>]*>\s*/g, '').replace(/<!DOCTYPE[^>]*>\s*/g, '').replace(/<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}
  </g>
  <g>
    <rect x="${badgeX}" y="${badgeY}" width="${badgeW}" height="${badgeH}" rx="26" fill="${brand.bg}"/>
    <rect x="${badgeX + 10}" y="${badgeY + 9}" width="34" height="34" rx="12" fill="rgba(255,255,255,0.18)"/>
    <text x="${badgeX + 27}" y="${badgeY + 26}" fill="${brand.fg}" font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="middle">${brand.short}</text>
    <text x="${badgeX + 10 + 34 + 10}" y="${badgeY + 26}" fill="${brand.fg}" font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" font-size="15" font-weight="600" text-anchor="start" dominant-baseline="middle">${brand.label}</text>
  </g>
</svg>`;

    const blob = new Blob([wrapped], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'qrcode-social.svg';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (canvasRef.current && qrData.content) {
      QRCode.toCanvas(canvasRef.current, qrData.content, {
        width: qrData.customization.size,
        margin: Math.max(0, Math.min(10, qrData.customization.margin ?? 2)),
        errorCorrectionLevel: qrData.customization.logo ? 'H' : qrData.customization.errorCorrectionLevel,
        color: {
          dark: qrData.customization.color,
          light: qrData.customization.backgroundColor
        }
      }).then(() => {
        if (qrData.customization.logo && canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
            const img = new Image();
            img.onload = () => {
              const canvasSize = qrData.customization.size;
              const logoSize = (canvasSize * (qrData.customization.logoSize || 20)) / 100;
              const x = (canvasSize - logoSize) / 2;
              const y = (canvasSize - logoSize) / 2;
              
              ctx.fillStyle = qrData.customization.backgroundColor;
              ctx.fillRect(x - 2, y - 2, logoSize + 4, logoSize + 4);
              
              ctx.drawImage(img, x, y, logoSize, logoSize);
            };
            img.src = qrData.customization.logo;
          }
        }

        // For Social QR, auto-draw selected platform mark at center when no custom logo.
        if (!qrData.customization.logo && qrData.type === 'social' && canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
            const brand = socialBrand(qrData.social.platform);
            const canvasSize = qrData.customization.size;
            const logoSize = Math.max(28, Math.min(64, Math.round(canvasSize * 0.2)));
            const x = (canvasSize - logoSize) / 2;
            const y = (canvasSize - logoSize) / 2;

            ctx.fillStyle = qrData.customization.backgroundColor;
            roundedRect(ctx, x - 4, y - 4, logoSize + 8, logoSize + 8, 10);
            ctx.fill();

            ctx.fillStyle = brand.bg;
            roundedRect(ctx, x, y, logoSize, logoSize, 8);
            ctx.fill();

            ctx.fillStyle = brand.fg;
            ctx.font = `700 ${Math.max(10, Math.round(logoSize * 0.36))}px system-ui, -apple-system, Segoe UI, Roboto, Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(brand.short, x + logoSize / 2, y + logoSize / 2);
          }
        }
      }).catch(err => {
        console.error('QR Code generation failed:', err);
      });
    }
  }, [qrData]);

  const downloadQR = (format: 'png' | 'svg') => {
    if (!qrData.content) {
      toast.error('Please enter content to generate QR code');
      return;
    }

    if (format === 'png') {
      if (canvasRef.current) {
        if (qrData.type === 'social' && qrData.social.url) {
          downloadSocialPNG();
          toast.success('QR code downloaded as PNG!');
          return;
        }

        const url = canvasRef.current.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'qrcode.png';
        link.href = url;
        link.click();
        toast.success('QR code downloaded as PNG!');
      } else {
        toast.error('Failed to download QR code');
      }
    } else {
      if (qrData.type === 'social' && qrData.social.url) {
        downloadSocialSVG()
          .then(() => toast.success('QR code downloaded as SVG!'))
          .catch((err) => {
            toast.error('Failed to download QR code');
            console.error(err);
          });
        return;
      }

      QRCode.toString(qrData.content, {
        type: 'svg',
        width: qrData.customization.size,
        margin: Math.max(0, Math.min(10, qrData.customization.margin ?? 2)),
        errorCorrectionLevel: qrData.customization.logo ? 'H' : qrData.customization.errorCorrectionLevel,
        color: {
          dark: qrData.customization.color,
          light: qrData.customization.backgroundColor
        }
      }).then(svg => {
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = 'qrcode.svg';
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
        toast.success('QR code downloaded as SVG!');
      }).catch(err => {
        toast.error('Failed to download QR code');
        console.error(err);
      });
    }
  };

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>QR Code Preview</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <div className="flex justify-center">
          <div 
            className="border-2 border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: qrData.customization.backgroundColor }}
          >
            <canvas ref={canvasRef} className="mx-auto" />
          </div>
        </div>

        <div className="text-sm text-gray-600">
          <p><strong>Type:</strong> {qrData.type.toUpperCase()}</p>
          <p><strong>Size:</strong> {qrData.customization.size}x{qrData.customization.size}</p>
        </div>

        {qrData.type === 'social' && qrData.social.url && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex justify-center"
          >
            <a
              href={qrData.social.url}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm shadow-md hover:shadow-lg transition ${socialBrand(qrData.social.platform).className}`}
              title={qrData.social.url}
            >
              {socialBrand(qrData.social.platform).icon}
              <span>{socialBrand(qrData.social.platform).label}</span>
            </a>
          </motion.div>
        )}

        {qrData.type === 'social' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {socialPlatforms.map((p) => {
              const active = p.id === qrData.social.platform;
              return (
                <span
                  key={p.id}
                  className={`px-3 py-1 rounded-full text-xs border ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300'
                  }`}
                >
                  {p.label}
                </span>
              );
            })}
          </motion.div>
        )}

        <div className="flex gap-2 justify-center">
          <Button onClick={() => downloadQR('png')} className="hover:scale-105 transition-transform">
            Download PNG
          </Button>
          <Button onClick={() => downloadQR('svg')} variant="outline" className="hover:scale-105 transition-transform">
            Download SVG
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default QRCodeDisplay;
