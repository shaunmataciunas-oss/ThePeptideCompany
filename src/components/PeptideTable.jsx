import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PeptideTable = () => {
  // Comprehensive list of 31 research peptides
  const peptides = [
    { id: 11, name: 'BPC-157', purity: '99.0%+', form: 'Lyophilized Powder', price: '£19.99' },
    { id: 2, name: 'TB-500', purity: '98.8%', form: 'Lyophilized Powder', price: '£94.99' },
    { id: 3, name: 'Ipamorelin', purity: '99.5%', form: 'Lyophilized Powder', price: '£79.99' },
    { id: 4, name: 'CJC-1295 No DAC', purity: '98.9%', form: 'Lyophilized Powder', price: '£84.99' },
    { id: 12, name: 'CJC-1295 DAC', purity: '99.1%', form: 'Lyophilized Powder', price: '£89.99' },
    { id: 5, name: 'Sermorelin', purity: '99.1%', form: 'Lyophilized Powder', price: '£74.99' },
    { id: 6, name: 'Melanotan II', purity: '98.5%', form: 'Lyophilized Powder', price: '£69.99' },
    { id: 7, name: 'PT-141 (Bremelanotide)', purity: '99.3%', form: 'Lyophilized Powder', price: '£92.99' },
    { id: 8, name: 'GHK-Cu', purity: '98.7%', form: 'Lyophilized Powder', price: '£64.99' },
    { id: 9, name: 'Thymosin Alpha-1', purity: '99.4%', form: 'Lyophilized Powder', price: '£104.99' },
    { id: 10, name: 'Epithalon', purity: '99.0%', form: 'Lyophilized Powder', price: '£89.99' },
    { id: 13, name: 'DSIP', purity: '98.5%', form: 'Lyophilized Powder', price: '£59.99' },
    { id: 14, name: 'Selank', purity: '99.2%', form: 'Lyophilized Powder', price: '£49.99' },
    { id: 15, name: 'Semax', purity: '99.1%', form: 'Lyophilized Powder', price: '£54.99' },
    { id: 16, name: 'Hexarelin', purity: '98.9%', form: 'Lyophilized Powder', price: '£64.99' },
    { id: 17, name: 'GHRP-2', purity: '98.8%', form: 'Lyophilized Powder', price: '£44.99' },
    { id: 18, name: 'GHRP-6', purity: '98.8%', form: 'Lyophilized Powder', price: '£44.99' },
    { id: 19, name: 'MGF', purity: '99.0%', form: 'Lyophilized Powder', price: '£59.99' },
    { id: 20, name: 'PEG-MGF', purity: '99.0%', form: 'Lyophilized Powder', price: '£74.99' },
    { id: 21, name: 'Fragment 176-191', purity: '98.5%', form: 'Lyophilized Powder', price: '£69.99' },
    { id: 22, name: 'AOD-9604', purity: '98.7%', form: 'Lyophilized Powder', price: '£79.99' },
    { id: 23, name: 'Tesamorelin', purity: '99.2%', form: 'Lyophilized Powder', price: '£119.99' },
    { id: 24, name: 'Gonadorelin', purity: '98.6%', form: 'Lyophilized Powder', price: '£39.99' },
    { id: 25, name: 'Oxytocin', purity: '99.5%', form: 'Lyophilized Powder', price: '£34.99' },
    { id: 26, name: 'BPC-157 / TB-500 Blend', purity: '99.0%', form: 'Lyophilized Powder', price: '£109.99' },
    { id: 27, name: 'MK-677', purity: '98.9%', form: 'Solution', price: '£64.99' },
    { id: 28, name: 'LGD-4033', purity: '98.5%', form: 'Solution', price: '£59.99' },
    { id: 29, name: 'RAD-140', purity: '98.5%', form: 'Solution', price: '£69.99' },
    { id: 30, name: 'GW-501516', purity: '99.1%', form: 'Solution', price: '£59.99' },
    { id: 31, name: 'SR-9009', purity: '98.8%', form: 'Solution', price: '£64.99' },
    { id: 32, name: 'YK-11', purity: '98.2%', form: 'Solution', price: '£74.99' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-teal-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-blue-600 to-teal-500 text-white">
              <th className="p-4 font-semibold text-sm uppercase tracking-wider">Peptide Name</th>
              <th className="p-4 font-semibold text-sm uppercase tracking-wider">Purity</th>
              <th className="p-4 font-semibold text-sm uppercase tracking-wider hidden md:table-cell">Form</th>
              <th className="p-4 font-semibold text-sm uppercase tracking-wider">Price (From)</th>
              <th className="p-4 font-semibold text-sm uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {peptides.map((peptide, index) => (
              <tr 
                key={peptide.id} 
                className={`hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
              >
                <td className="p-4 font-medium text-gray-900 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-500 flex-shrink-0" />
                  {peptide.name}
                </td>
                <td className="p-4 text-gray-600 font-medium">{peptide.purity}</td>
                <td className="p-4 text-gray-600 hidden md:table-cell">{peptide.form}</td>
                <td className="p-4 font-bold text-blue-700">{peptide.price}</td>
                <td className="p-4 text-right">
                  <Link to={`/product/${peptide.id}`}>
                    <Button size="sm" variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600">
                      View Details
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PeptideTable;