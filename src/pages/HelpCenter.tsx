
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const HelpCenter = () => {
  const faqs = [
    {
      question: "How do I create a digital business card?",
      answer: "Go to the 'Create Card' page, choose a template, fill in your information, customize the design, and download your card."
    },
    {
      question: "What formats can I download my card in?",
      answer: "You can download your digital business card as PDF, JPG image, or vCard format for easy sharing and importing to contacts."
    },
    {
      question: "How do I generate a QR code?",
      answer: "Visit our QR Generator page, enter your text, URL, or contact information, customize the design, and download your QR code."
    },
    {
      question: "Can I edit my card after creating it?",
      answer: "Yes, you can make changes to your card design and information anytime before downloading the final version."
    },
    {
      question: "Is my information secure?",
      answer: "Yes, we take privacy seriously. Your personal information is processed securely and we don't store your data unnecessarily."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
            <p className="text-lg text-gray-600">Find answers to common questions and get help with QuickDVC</p>
          </div>

          <div className="grid gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Getting Started</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Creating Your First Digital Card</h3>
                  <p className="text-gray-600">Follow these simple steps to create your professional digital business card in minutes.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">QR Code Generation</h3>
                  <p className="text-gray-600">Learn how to generate custom QR codes for your business, contact information, or any content.</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Need More Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Can't find what you're looking for? Our support team is here to help you.
                </p>
                <a 
                  href="/contact" 
                  className="inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Contact Support
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HelpCenter;
