import { useState, useEffect } from 'react';
import { fetchEmployerJobs, fetchApplicantsForJob, postJob } from '../api/api';
import WorkerCard from '../components/WorkerCard';

function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showJobForm, setShowJobForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const user = JSON.parse(localStorage.getItem('user'));

  const [jobFormData, setJobFormData] = useState({
    title: '',
    wage: '',
    location: '',
    description: '',
    type: 'Full-time',
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const response = await fetchEmployerJobs();
      setJobs(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setLoading(false);
    }
  };

  const handleJobFormChange = (e) => {
    setJobFormData({
      ...jobFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    try {
      await postJob({ ...jobFormData, employer: user.name });
      alert('Job posted successfully!');
      setShowJobForm(false);
      setJobFormData({
        title: '',
        wage: '',
        location: '',
        description: '',
        type: 'Full-time',
      });
      loadDashboardData();
    } catch (error) {
      console.error('Error posting job:', error);
      alert('Error posting job. Please try again.');
    }
  };

  const handleViewApplicants = async (jobId) => {
    try {
      const response = await fetchApplicantsForJob(jobId);
      setApplicants(response.data);
      setSelectedJob(jobId);
    } catch (error) {
      console.error('Error fetching applicants:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Employer Dashboard
            </h1>
            <p className="text-gray-600">Welcome, {user?.name}</p>
          </div>
          <button
            onClick={() => setShowJobForm(!showJobForm)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition font-semibold"
          >
            {showJobForm ? 'Cancel' : '+ Post New Job'}
          </button>
        </div>

        {showJobForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Post a New Job</h2>
            <form onSubmit={handlePostJob}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Job Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={jobFormData.title}
                    onChange={handleJobFormChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Construction Worker"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Wage
                  </label>
                  <input
                    type="text"
                    name="wage"
                    value={jobFormData.wage}
                    onChange={handleJobFormChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. ₹500/day"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={jobFormData.location}
                    onChange={handleJobFormChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Mumbai"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Job Type
                  </label>
                  <select
                    name="type"
                    value={jobFormData.type}
                    onChange={handleJobFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Job Description
                </label>
                <textarea
                  name="description"
                  value={jobFormData.description}
                  onChange={handleJobFormChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe the job requirements and responsibilities..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition font-semibold"
              >
                Post Job
              </button>
            </form>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Posted Jobs</h2>
            {jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map(job => (
                  <div
                    key={job.id}
                    className="border border-gray-200 p-4 rounded-lg hover:shadow-md transition"
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {job.title}
                    </h3>
                    <div className="space-y-1 text-sm text-gray-600 mb-3">
                      <p>{job.location} • {job.wage}</p>
                      <p>Type: {job.type}</p>
                      <p>Posted: {job.postedDate}</p>
                    </div>
                    <button
                      onClick={() => handleViewApplicants(job.id)}
                      className={`px-4 py-2 rounded transition text-sm ${
                        selectedJob === job.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-500 text-white hover:bg-blue-600'
                      }`}
                    >
                      View Applicants
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">No jobs posted yet</p>
                <button
                  onClick={() => setShowJobForm(true)}
                  className="text-blue-500 hover:text-blue-600 font-semibold"
                >
                  Post Your First Job
                </button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {selectedJob ? 'Applicants' : 'Select a Job'}
            </h2>
            {selectedJob ? (
              applicants.length > 0 ? (
                <div className="space-y-4">
                  {applicants.map(worker => (
                    <WorkerCard key={worker.id} worker={worker} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600">No applicants yet for this job</p>
                </div>
              )
            ) : (
              <div className="text-center py-8">
                <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p className="text-gray-600">
                  Select a job from the left to view applicants
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployerDashboard;
