'use client';

import { useState } from 'react';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "How does palm biometric authentication work?",
    answer: "Our advanced AI analyzes unique palm patterns including veins, creases, and surface features. This creates a secure biometric signature that's more unique than fingerprints and can't be easily replicated."
  },
  {
    question: "Is my palm data stored or shared?",
    answer: "No. Your palm data is processed locally on your device and immediately discarded. Only a secure hash is temporarily used for verification. We never store or share your biometric data."
  },
  {
    question: "What if palm scanning doesn't work?",
    answer: "Ensure good lighting and hold your palm steady. You can retry up to 3 times. If issues persist, contact support for alternative authentication methods."
  },
  {
    question: "How secure are my payments?",
    answer: "We use bank-level encryption, Stripe payment processing, and biometric verification. All transactions are monitored for fraud and your data is never stored on our servers."
  },
  {
    question: "Can I use Palm Pay offline?",
    answer: "Basic functionality works offline, but payments require internet connection for security verification. Your app will notify you when offline mode is active."
  }
];

export default function HelpSection() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">🆘 Help & Support</h2>
        <p className="text-gray-600">Get answers to common questions and find support</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left">
          <div className="text-2xl mb-2">📞</div>
          <div className="font-semibold text-blue-800">Call Support</div>
          <div className="text-sm text-blue-600">24/7 available</div>
        </button>
        <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left">
          <div className="text-2xl mb-2">💬</div>
          <div className="font-semibold text-green-800">Live Chat</div>
          <div className="text-sm text-green-600">Instant help</div>
        </button>
      </div>

      {/* FAQ Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Frequently Asked Questions</h3>
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
              className="w-full p-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-800">{faq.question}</span>
              <span className="text-gray-500">
                {expandedFAQ === index ? '−' : '+'}
              </span>
            </button>
            {expandedFAQ === index && (
              <div className="px-4 pb-4 text-gray-600 animate-fadeIn">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Contact Information */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2">Need More Help?</h4>
        <div className="space-y-2 text-sm text-gray-600">
          <p>📧 Email: support@palm-pay.com</p>
          <p>📱 Phone: 1-800-PALM-PAY</p>
          <p>🌐 Website: www.palm-pay.com/support</p>
        </div>
      </div>

      {/* Security Notice */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start space-x-3">
          <span className="text-yellow-600 text-xl">🔒</span>
          <div>
            <h4 className="font-semibold text-yellow-800">Security First</h4>
            <p className="text-sm text-yellow-700 mt-1">
              Your security is our top priority. All communications are encrypted and your data is protected with bank-level security.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}