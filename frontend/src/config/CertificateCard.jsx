import React from 'react';
import { Award, Calendar, Download } from 'lucide-react';

const CertificateCard = ({ certificate }) => {
  const { learningPath, issueDate, certificateCode } = certificate;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2"></div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-yellow-50 rounded-full">
            <Award className="w-8 h-8 text-yellow-600" />
          </div>
          <span className="text-xs font-mono text-gray-400">{certificateCode}</span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          {learningPath.name}
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          {learningPath.category?.name || 'Course Completion'}
        </p>
        
        <div className="flex items-center text-sm text-gray-500 mb-6">
          <Calendar className="w-4 h-4 mr-2" />
          Issued on {new Date(issueDate).toLocaleDateString()}
        </div>

        <button className="w-full py-2 px-4 border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>
    </div>
  );
};

export default CertificateCard;