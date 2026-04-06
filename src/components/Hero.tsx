
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ScanLine } from 'lucide-react';
import HeroCardQrFlip from './HeroCardQrFlip';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gray-50 rounded-full text-sm text-gray-600 mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Professional digital cards
          </div>

          <div className="mb-8 flex justify-center px-2">
            <div className="inline-flex max-w-lg items-center gap-3 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-violet-50 px-4 py-3 text-left shadow-sm sm:px-5 sm:py-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
                <ScanLine className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 sm:text-base">Scan once, save to contacts</p>
                <p className="mt-0.5 text-xs text-gray-600 sm:text-sm">
                  Put your details in a QR code—when they scan it, their phone can add you as a contact instantly.
                </p>
              </div>
            </div>
          </div>

          <h1
            className="mb-4 text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-gray-900"
            aria-label="Your Digital Card. One QR Scan"
          >
            Your Digital Card. One QR Scan
          </h1>

          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Create yours in seconds
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link
              to="/create-card"
              className="inline-flex items-center px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors group"
            >
              Start Creating
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/qr-generator"
              className="inline-flex items-center px-8 py-4 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Generate QR Code
            </Link>
          </div>
        </div>

        <div className="mb-16">
          <HeroCardQrFlip />
        </div>
      </div>
    </section>
  );
};

export default Hero;
