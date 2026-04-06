
import React from 'react';
import { Edit, Eye, Share } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Edit,
      title: 'Create',
      description: 'Fill in your details and customize your digital card with our simple form.'
    },
    {
      icon: Eye,
      title: 'Preview',
      description: 'See your card come to life with real-time preview as you make changes.'
    },
    {
      icon: Share,
      title: 'Share',
      description: 'Export, download, or share your card with a custom URL and QR code.'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 dark:text-white mb-4">
            How it works
          </h2>
          <p className="text-lg text-gray-500 dark:text-zinc-400">
            Three simple steps to your professional digital card
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gray-50 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-gray-100 dark:border-white/10">
                <step.icon className="w-8 h-8 text-gray-600 dark:text-zinc-300" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 dark:text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
