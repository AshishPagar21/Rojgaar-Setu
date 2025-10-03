import { useState, useEffect } from 'react';
import { fetchAdminStats, fetchJobs, fetchWorkers } from '../api/api';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const [statsRes, jobsRes, workersRes] = await Promise.all([
        fetchAdminStats(),
        fetchJobs(),
        fetchWorkers(),
      ]);
      setStats(statsRes.data);
      setJobs(jobsRes.data);
      setWorkers(workersRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading admin data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-blue-100 text-sm">Total Jobs</p>
                <p className="text-4xl font-bold">{stats?.totalJobs || 0}</p>
              </div>
              <svg className="w-12 h-12 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-green-100 text-sm">Total Workers</p>
                <p className="text-4xl font-bold">{stats?.totalWorkers || 0}</p>
              </div>
              <svg className="w-12 h-12 text-green-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-purple-100 text-sm">Total Employers</p>
                <p className="text-4xl font-bold">{stats?.totalEmployers || 0}</p>
              </div>
              <svg className="w-12 h-12 text-purple-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-orange-100 text-sm">Applications</p>
                <p className="text-4xl font-bold">{stats?.totalApplications || 0}</p>
              </div>
              <svg className="w-12 h-12 text-orange-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 font-semibold ${
                  activeTab === 'overview'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('jobs')}
                className={`px-6 py-4 font-semibold ${
                  activeTab === 'jobs'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Jobs
              </button>
              <button
                onClick={() => setActiveTab('workers')}
                className={`px-6 py-4 font-semibold ${
                  activeTab === 'workers'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Workers
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">System Overview</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-2">Platform Activity</h3>
                    <p className="text-gray-600">
                      The platform currently has {stats?.totalJobs} active jobs posted by {stats?.totalEmployers} employers,
                      with {stats?.totalWorkers} registered workers and {stats?.totalApplications} total applications submitted.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-2">Recent Activity</h3>
                    <p className="text-gray-600">
                      Monitor user registrations, job postings, and applications in real-time.
                      Use the tabs above to manage jobs and workers.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'jobs' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">All Jobs</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Job Title</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Employer</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Wage</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Posted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {jobs.map(job => (
                        <tr key={job.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{job.title}</td>
                          <td className="px-4 py-3 text-gray-600">{job.employer}</td>
                          <td className="px-4 py-3 text-gray-600">{job.location}</td>
                          <td className="px-4 py-3 text-gray-600">{job.wage}</td>
                          <td className="px-4 py-3 text-gray-600">{job.postedDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'workers' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">All Workers</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Skills</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Experience</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rating</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {workers.map(worker => (
                        <tr key={worker.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{worker.name}</td>
                          <td className="px-4 py-3 text-gray-600">{worker.location}</td>
                          <td className="px-4 py-3 text-gray-600">{worker.skills.join(', ')}</td>
                          <td className="px-4 py-3 text-gray-600">{worker.experience}</td>
                          <td className="px-4 py-3 text-gray-600">{worker.rating}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
