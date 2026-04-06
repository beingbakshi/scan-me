
import React from 'react';
import { CreditCard, QrCode, UserPlus, Palette } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: CreditCard,
      title: 'Digital Cards',
      description: 'Create professional digital business cards with customizable templates and real-time preview.'
    },
    {
      icon: QrCode,
      title: 'QR Codes',
      description: 'Generate branded QR codes for contact info, websites, and payment links with custom styling.'
    },
    {
      icon: UserPlus,
      title: 'Scan & save to contacts',
      description:
        'Share a contact QR code so people scan once and save your name, phone, email, and company straight to their phone.'
    },
    {
      icon: Palette,
      title: 'Customization',
      description: 'Personalize with custom colors, fonts, logos, and branding to match your style.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-zinc-900/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 dark:text-white mb-4">
            Everything you need
          </h2>
          <p className="text-lg text-gray-500 dark:text-zinc-400">
            Simple tools to create, share, and get saved in someone&apos;s contacts in seconds
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-lg shadow-sm flex items-center justify-center mx-auto mb-4 border border-gray-100 dark:border-white/10">
                <feature.icon className="w-6 h-6 text-gray-600 dark:text-zinc-300" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 dark:text-zinc-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
