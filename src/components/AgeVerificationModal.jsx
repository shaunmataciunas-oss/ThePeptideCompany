import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AgeVerificationModal = ({ isOpen, onVerify }) => {
  const [agreed, setAgreed] = useState(false);

  const handleVerify = () => {
    if (agreed) {
      onVerify(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Age Verification Required
              </h2>
              
              <p className="text-gray-600 mb-6">
                Access to this website is restricted to individuals 18 years of age or older. All products are strictly for research purposes only and not intended for human consumption.
              </p>

              <div className="w-full bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  <strong>Legal Notice:</strong> By entering this site, you confirm that you are purchasing peptides for legitimate research purposes in compliance with UK law.
                </p>
              </div>

              <label className="flex items-start space-x-3 mb-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 text-left">
                  I confirm that I am 18 years of age or older and that I understand all products are for research use only, not for human consumption.
                </span>
              </label>

              <div className="flex space-x-4 w-full">
                <Button
                  onClick={handleVerify}
                  disabled={!agreed}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Enter Site
                </Button>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                If you do not meet these requirements, please exit this website immediately.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AgeVerificationModal;