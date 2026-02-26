import React, { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Sidebar from '../../components/Sidebar';
import certificateService from '../../services/certificateService';
import CertificateCard from '../../components/user/CertificateCard';

const MyCertificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        setLoading(true);
        const data = await certificateService.getMyCertificates();
        setCertificates(data);
      } catch (err) {
        console.error('Error fetching certificates:', err);
        setError('Failed to load certificates');
        toast.error('Failed to load certificates');
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Award className="w-8 h-8 text-indigo-600" />
              My Certificates
            </h1>
            <p className="text-gray-600 mt-2">
              View and download your earned certificates
            </p>
          </motion.div>

          {certificates.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Certificates Yet</h3>
              <p className="text-gray-500 mb-6">
                Complete learning paths to earn certificates. Keep learning!
              </p>
              <a
                href="/learning-paths"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Explore Courses
              </a>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {certificates.map((cert) => (
                <CertificateCard key={cert._id} certificate={cert} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyCertificates;