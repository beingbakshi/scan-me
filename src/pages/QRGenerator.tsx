import React, { useMemo, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import QRCodeDisplay from '@/components/qr/QRCodeDisplay';
import QRCustomization from '@/components/qr/QRCustomization';
import BackButton from '@/components/BackButton';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

export interface QRData {
  type: 'text' | 'url' | 'vcard' | 'whatsapp' | 'email' | 'phone' | 'upi' | 'social';
  content: string;
  // Kept internally (UI removed) to style the preview container if needed.
  themePreset:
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

  social: {
    platform: 'linkedin' | 'instagram' | 'twitter' | 'youtube' | 'facebook' | 'tiktok';
    username: string;
    url: string;
  };

  customization: {
    size: number;
    color: string;
    backgroundColor: string;
    logo?: string;
    logoSize: number;
    margin: number;
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  };
}

const QRGenerator = () => {
  const location = useLocation();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const [qrData, setQRData] = useState<QRData>({
    type: 'text',
    content: '',
    themePreset: 'business',
    social: {
      platform: 'linkedin',
      username: '',
      url: ''
    },
    customization: {
      size: 256,
      color: '#000000',
      backgroundColor: '#ffffff',
      logoSize: 40,
      margin: 2,
      errorCorrectionLevel: 'M'
    }
  });

  type VCardData = {
    name: string;
    phone: string;
    email: string;
    company: string;
    title: string;
    website: string;
  };

  const [vCardData, setVCardData] = useState<VCardData>({
    name: '',
    phone: '',
    email: '',
    company: '',
    title: '',
    website: ''
  });

  const generateVCardFromData = React.useCallback((data: Partial<VCardData>) => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${data.name || ''}
ORG:${data.company || ''}
TITLE:${data.title || ''}
TEL:${data.phone || ''}
EMAIL:${data.email || ''}
URL:${data.website || ''}
END:VCARD`;
    setQRData(prev => ({ ...prev, content: vcard }));
  }, []);

  // Handle state from home hero (contact card demo) navigation
  useEffect(() => {
    if (!location.state || typeof location.state !== 'object') return;
    const st = location.state as { type?: string; vCardData?: VCardData };
    if (st.type === 'vcard' && st.vCardData) {
      setQRData(prev => ({ ...prev, type: 'vcard' }));
      setVCardData(st.vCardData);
      generateVCardFromData(st.vCardData);
    }
  }, [location.state, generateVCardFromData]);

  const normalizeUsername = (raw: string) => raw.trim().replace(/^@+/, '');

  const socialBaseUrl: Record<QRData['social']['platform'], string> = {
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/in/',
    twitter: 'https://twitter.com/',
    youtube: 'https://youtube.com/@',
    facebook: 'https://facebook.com/',
    tiktok: 'https://tiktok.com/@'
  };

  const buildSocialUrl = (platform: QRData['social']['platform'], username: string) => {
    const u = normalizeUsername(username);
    if (!u) return '';
    return `${socialBaseUrl[platform]}${u}`;
  };

  useEffect(() => {
    if (qrData.type !== 'social') return;
    const nextUrl = buildSocialUrl(qrData.social.platform, qrData.social.username);
    setQRData(prev => ({
      ...prev,
      social: { ...prev.social, url: nextUrl },
      content: nextUrl
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qrData.type, qrData.social.platform, qrData.social.username]);

  const updateQRData = (field: keyof QRData, value: unknown) => {
    setQRData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateCustomization = (field: keyof QRData['customization'], value: unknown) => {
    setQRData(prev => ({
      ...prev,
      customization: {
        ...prev.customization,
        [field]: value
      }
    }));
  };

  const updateSocial = (patch: Partial<QRData['social']>) => {
    setQRData(prev => ({
      ...prev,
      social: { ...prev.social, ...patch }
    }));
  };

  const handleVCardChange = (field: keyof typeof vCardData, value: string) => {
    const newVCardData = { ...vCardData, [field]: value };
    setVCardData(newVCardData);
    generateVCardFromData(newVCardData);
  };

  const validateQR = () => {
    if (qrData.type === 'social') {
      const u = normalizeUsername(qrData.social.username);
      if (!u) return 'Please enter a username / handle';
      const url = buildSocialUrl(qrData.social.platform, u);
      if (!url) return 'Please enter a valid username';
      return null;
    }

    if (!qrData.content || !qrData.content.trim()) return 'Please enter content before generating';
    if (qrData.type === 'url') {
      try {
        new URL(qrData.content.trim());
      } catch {
        return 'Please enter a valid URL (include https://)';
      }
    }
    return null;
  };

  const handleGenerateQR = () => {
    const err = validateQR();
    if (err) {
      toast.error(err);
      setIsGenerated(false);
      return;
    }

    setIsGenerating(true);
    setIsGenerated(false);
    window.setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
      toast.success('QR code generated!');
    }, 350);
  };

  const canCopyUrl = useMemo(() => {
    try {
      new URL(qrData.content.trim());
      return true;
    } catch {
      return false;
    }
  }, [qrData.content]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 pt-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2 animate-fade-in bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                QR Code Generator
              </h1>
              <p className="text-gray-600 animate-fade-in">Generate custom QR codes for various purposes</p>
            </div>
            <div className="animate-slide-in-right">
              <BackButton to="/" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Generator Panel */}
            <div className="space-y-6 animate-slide-in-right">
              <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    QR Code Type
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { type: 'text', label: 'Text', icon: '📝' },
                      { type: 'url', label: 'Website', icon: '🌐' },
                      { type: 'vcard', label: 'Contact', icon: '👤' },
                      { type: 'whatsapp', label: 'WhatsApp', icon: '💬' },
                      { type: 'email', label: 'Email', icon: '✉️' },
                      { type: 'phone', label: 'Phone', icon: '📞' },
                      { type: 'upi', label: 'Payment', icon: '💰' },
                      { type: 'social', label: 'Social Media', icon: '🌟' }
                    ].map((option) => (
                      <Button
                        key={option.type}
                        variant={qrData.type === option.type ? 'default' : 'outline'}
                        onClick={() => {
                          updateQRData('type', option.type);
                          setIsGenerated(false);
                        }}
                        className={`text-sm hover:scale-105 transition-all duration-200 h-12 ${
                          qrData.type === option.type 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg' 
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <span className="mr-2">{option.icon}</span>
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    Content
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {qrData.type === 'text' && (
                    <div>
                      <Label htmlFor="text-content" className="text-gray-700 font-medium">Text Content</Label>
                      <Textarea
                        id="text-content"
                        value={qrData.content}
                        onChange={(e) => updateQRData('content', e.target.value)}
                        placeholder="Enter your text here..."
                        className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                        rows={4}
                      />
                    </div>
                  )}

                  {qrData.type === 'url' && (
                    <div>
                      <Label htmlFor="url-content" className="text-gray-700 font-medium">Website URL</Label>
                      <Input
                        id="url-content"
                        value={qrData.content}
                        onChange={(e) => updateQRData('content', e.target.value)}
                        placeholder="https://example.com"
                        className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                      />
                    </div>
                  )}

                  {qrData.type === 'vcard' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="vcard-name" className="text-gray-700 font-medium">Name</Label>
                          <Input
                            id="vcard-name"
                            value={vCardData.name}
                            onChange={(e) => handleVCardChange('name', e.target.value)}
                            placeholder="John Doe"
                            className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                          />
                        </div>
                        <div>
                          <Label htmlFor="vcard-phone" className="text-gray-700 font-medium">Phone</Label>
                          <Input
                            id="vcard-phone"
                            value={vCardData.phone}
                            onChange={(e) => handleVCardChange('phone', e.target.value)}
                            placeholder="+1234567890"
                            className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="vcard-email" className="text-gray-700 font-medium">Email</Label>
                          <Input
                            id="vcard-email"
                            value={vCardData.email}
                            onChange={(e) => handleVCardChange('email', e.target.value)}
                            placeholder="john@example.com"
                            className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                          />
                        </div>
                        <div>
                          <Label htmlFor="vcard-company" className="text-gray-700 font-medium">Company</Label>
                          <Input
                            id="vcard-company"
                            value={vCardData.company}
                            onChange={(e) => handleVCardChange('company', e.target.value)}
                            placeholder="Tech Corp"
                            className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="vcard-title" className="text-gray-700 font-medium">Job Title</Label>
                          <Input
                            id="vcard-title"
                            value={vCardData.title}
                            onChange={(e) => handleVCardChange('title', e.target.value)}
                            placeholder="Product Designer"
                            className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                          />
                        </div>
                        <div>
                          <Label htmlFor="vcard-website" className="text-gray-700 font-medium">Website</Label>
                          <Input
                            id="vcard-website"
                            value={vCardData.website}
                            onChange={(e) => handleVCardChange('website', e.target.value)}
                            placeholder="https://johndoe.com"
                            className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {qrData.type === 'whatsapp' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="whatsapp-number" className="text-gray-700 font-medium">Phone Number (with country code)</Label>
                        <Input
                          id="whatsapp-number"
                          placeholder="+1234567890"
                          onChange={(e) => {
                            const number = e.target.value.replace(/[^\d+]/g, '');
                            updateQRData('content', `https://wa.me/${number.replace('+', '')}`);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-green-400 rounded-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="whatsapp-message" className="text-gray-700 font-medium">Pre-filled Message (optional)</Label>
                        <Textarea
                          id="whatsapp-message"
                          placeholder="Hello! I found your contact..."
                          onChange={(e) => {
                            const currentUrl = qrData.content;
                            const baseUrl = currentUrl.split('?')[0];
                            const message = encodeURIComponent(e.target.value);
                            updateQRData('content', `${baseUrl}${message ? `?text=${message}` : ''}`);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-green-400 rounded-lg"
                          rows={3}
                        />
                      </div>
                    </div>
                  )}

                  {qrData.type === 'email' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="email-address" className="text-gray-700 font-medium">Email Address</Label>
                        <Input
                          id="email-address"
                          placeholder="john@example.com"
                          onChange={(e) => {
                            updateQRData('content', `mailto:${e.target.value}`);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email-subject" className="text-gray-700 font-medium">Subject</Label>
                        <Input
                          id="email-subject"
                          placeholder="Subject line"
                          onChange={(e) => {
                            const email = qrData.content.split('mailto:')[1]?.split('?')[0] || '';
                            const subject = encodeURIComponent(e.target.value);
                            updateQRData('content', `mailto:${email}${subject ? `?subject=${subject}` : ''}`);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  {qrData.type === 'phone' && (
                    <div>
                      <Label htmlFor="phone-number" className="text-gray-700 font-medium">Phone Number</Label>
                      <Input
                        id="phone-number"
                        placeholder="+1234567890"
                        onChange={(e) => updateQRData('content', `tel:${e.target.value}`)}
                        className="transition-all duration-200 focus:scale-105 border-2 focus:border-blue-400 rounded-lg"
                      />
                    </div>
                  )}

                  {qrData.type === 'upi' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="upi-id" className="text-gray-700 font-medium">UPI ID</Label>
                        <Input
                          id="upi-id"
                          placeholder="user@paytm"
                          onChange={(e) => {
                            updateQRData('content', `upi://pay?pa=${e.target.value}`);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-orange-400 rounded-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="upi-amount" className="text-gray-700 font-medium">Amount (optional)</Label>
                        <Input
                          id="upi-amount"
                          type="number"
                          placeholder="100"
                          onChange={(e) => {
                            const upiId = qrData.content.split('pa=')[1]?.split('&')[0] || '';
                            updateQRData('content', `upi://pay?pa=${upiId}${e.target.value ? `&am=${e.target.value}` : ''}`);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-orange-400 rounded-lg"
                        />
                      </div>
                      <div>
                        <Label htmlFor="upi-note" className="text-gray-700 font-medium">Note (optional)</Label>
                        <Input
                          id="upi-note"
                          placeholder="Payment for services"
                          onChange={(e) => {
                            const baseUrl = qrData.content.split('&tn=')[0];
                            const note = encodeURIComponent(e.target.value);
                            updateQRData('content', `${baseUrl}${note ? `&tn=${note}` : ''}`);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-orange-400 rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  {qrData.type === 'social' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="social-platform" className="text-gray-700 font-medium">Platform</Label>
                        <select
                          id="social-platform"
                          value={qrData.social.platform}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 focus:scale-105 border-2 focus:border-purple-400 rounded-lg"
                          onChange={(e) => {
                            updateSocial({ platform: e.target.value as QRData['social']['platform'] });
                            setIsGenerated(false);
                          }}
                        >
                          <option value="linkedin">LinkedIn</option>
                          <option value="instagram">Instagram</option>
                          <option value="twitter">X / Twitter</option>
                          <option value="youtube">YouTube</option>
                          <option value="facebook">Facebook</option>
                          <option value="tiktok">TikTok</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="social-username" className="text-gray-700 font-medium">Username / Handle</Label>
                        <Input
                          id="social-username"
                          placeholder="@johndoe"
                          value={qrData.social.username}
                          onChange={(e) => {
                            updateSocial({ username: e.target.value });
                            setIsGenerated(false);
                          }}
                          className="transition-all duration-200 focus:scale-105 border-2 focus:border-purple-400 rounded-lg"
                        />
                        {qrData.social.url && (
                          <p className="mt-2 text-xs text-gray-600 break-all">
                            URL: <span className="font-medium">{qrData.social.url}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-col sm:flex-row gap-2">
                    <motion.div whileTap={{ scale: 0.98 }} className="flex-1">
                      <Button onClick={handleGenerateQR} disabled={isGenerating} className="w-full">
                        Generate QR Code
                      </Button>
                    </motion.div>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={!canCopyUrl}
                      onClick={() => {
                        navigator.clipboard.writeText(qrData.content.trim());
                        toast.success('URL copied!');
                      }}
                      className="w-full sm:w-auto"
                    >
                      Copy URL
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <QRCustomization
                customization={qrData.customization}
                onUpdate={updateCustomization}
              />
            </div>

            {/* Preview Panel */}
            <div className="lg:sticky lg:top-4 animate-slide-in-right">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div
                    key="qr-loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border bg-white/70 p-6 shadow-lg"
                  >
                    <div className="h-6 w-40 bg-gray-200/70 rounded animate-pulse mb-4" />
                    <div className="h-64 w-64 max-w-full mx-auto bg-gray-200/70 rounded-xl animate-pulse" />
                    <div className="h-10 w-full bg-gray-200/70 rounded animate-pulse mt-4" />
                  </motion.div>
                ) : (isGenerated || qrData.content.trim().length > 0) ? (
                  <motion.div
                    key="qr-ready"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  >
                    <QRCodeDisplay qrData={qrData} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="qr-empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border bg-white/70 p-6 shadow-lg text-center"
                  >
                    <p className="text-sm text-gray-600">
                      Fill in your content and click <strong>Generate QR Code</strong>.
                    </p>
                    <div className="mt-4 h-56 rounded-xl bg-gray-100/70" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QRGenerator;
