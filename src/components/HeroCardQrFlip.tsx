import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';

const sampleVCard = {
  name: 'John Doe',
  phone: '+1 (555) 123-4567',
  email: 'john@techinnovations.com',
  company: 'Tech Innovations Inc.',
  title: 'Product Designer',
  website: 'johndoe.design'
};

function buildVCardPayload(data: typeof sampleVCard) {
  return `BEGIN:VCARD
VERSION:3.0
FN:${data.name}
ORG:${data.company}
TITLE:${data.title}
TEL:${data.phone}
EMAIL:${data.email}
URL:${data.website}
END:VCARD`;
}

const QR_SIZE = 192;
const SCAN_TRAVEL = QR_SIZE - 8;

/**
 * Hero demo: floating contact QR (vCard) with scan-line animation; card preview beside it.
 */
const HeroCardQrFlip = () => {
  const navigate = useNavigate();
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);

  const demoQrContent = useMemo(() => buildVCardPayload(sampleVCard), []);

  const openContactQr = () => {
    navigate('/qr-generator', { state: { type: 'vcard', vCardData: sampleVCard } });
  };

  useEffect(() => {
    const canvas = qrCanvasRef.current;
    if (!canvas) return;
    QRCode.toCanvas(canvas, demoQrContent, {
      width: QR_SIZE,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
      errorCorrectionLevel: 'M'
    }).catch(() => {});
  }, [demoQrContent]);

  return (
    <div className="relative mx-auto w-full max-w-3xl pb-8">
      <div className="flex flex-col items-stretch gap-10 md:flex-row md:items-center md:justify-center md:gap-14">
        <motion.button
          type="button"
          onClick={openContactQr}
          className="relative mx-auto shrink-0 cursor-pointer rounded-2xl border border-gray-200/80 bg-white p-4 text-left shadow-xl ring-1 ring-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-900"
          animate={{ y: [0, -14, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          aria-label="Open QR generator with sample contact card"
        >
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-indigo-400/20 to-purple-500/20 blur-2xl" />

          <div
            className="relative overflow-hidden rounded-xl bg-white dark:bg-gray-950"
            style={{ width: QR_SIZE, height: QR_SIZE }}
          >
            <canvas ref={qrCanvasRef} className="block h-full w-full rounded-lg" />

            <div className="pointer-events-none absolute inset-0 rounded-lg">
              <motion.div
                className="absolute left-1 right-1 h-10 rounded-full bg-gradient-to-b from-transparent via-indigo-500/35 to-transparent shadow-[0_0_24px_rgba(99,102,241,0.45)]"
                initial={{ y: -8 }}
                animate={{ y: [-8, SCAN_TRAVEL, -8] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="pointer-events-none absolute inset-2 rounded-lg border border-indigo-400/25" />
            <motion.div
              className="pointer-events-none absolute left-2 top-2 h-5 w-5 border-l-2 border-t-2 border-indigo-500/70"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-indigo-500/70"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>

          <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            Contact QR — scan to save
          </p>
        </motion.button>

        <motion.div
          role="button"
          tabIndex={0}
          onClick={openContactQr}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openContactQr();
            }
          }}
          className="relative w-full max-w-sm cursor-pointer rounded-2xl bg-gradient-to-br from-blue-600 to-purple-700 p-6 text-left text-white shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 md:max-w-md"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="absolute right-3 top-3 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
          >
            Card preview
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="flex items-start justify-between gap-3 pr-20"
          >
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-bold">{sampleVCard.name}</h3>
              <p className="mt-1 text-sm opacity-90">{sampleVCard.title}</p>
              <p className="text-sm opacity-80">{sampleVCard.company}</p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
              JD
            </div>
          </motion.div>

          <motion.div
            className="mt-5 space-y-2 text-sm"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.08, delayChildren: 0.65 }
              }
            }}
          >
            {[
              { icon: '✉', text: sampleVCard.email },
              { icon: '📱', text: sampleVCard.phone },
              { icon: '🌐', text: sampleVCard.website }
            ].map((row) => (
              <motion.p
                key={row.text}
                className="flex items-center"
                variants={{
                  hidden: { opacity: 0, x: -8 },
                  show: { opacity: 1, x: 0 }
                }}
              >
                <span className="mr-2 w-4">{row.icon}</span>
                <span className="truncate">{row.text}</span>
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            className="mt-5 flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.4 }}
          >
            {['UI/UX', 'React', 'Figma'].map((tag) => (
              <span key={tag} className="rounded-full bg-white/20 px-2 py-1 text-xs">
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="absolute -bottom-2 -left-2 h-4 w-4 rounded-full bg-pink-400/80"
            animate={{ y: [0, 6, 0], scale: [1, 1.12, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: 0.3 }}
          />
          <motion.div
            className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-yellow-400/85"
            animate={{ y: [0, -6, 0], scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
          />
        </motion.div>
      </div>

      <motion.p
        className="mt-10 text-center text-sm text-zinc-500 dark:text-zinc-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        The QR encodes the same contact info as the card—scan with a phone to add to contacts · click to build yours
      </motion.p>
    </div>
  );
};

export default HeroCardQrFlip;
