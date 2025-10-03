import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const mockJobs = [
  {
    id: 1,
    title: 'Farm Labour',
    wage: '₹500/day',
    location: 'Pune',
    description: 'Need workers for seasonal farming work. Experience in agriculture preferred.',
    employer: 'Ramesh Farms',
    type: 'Full-time',
    postedDate: '2025-09-25',
  },
  {
    id: 2,
    title: 'Construction Helper',
    wage: '₹600/day',
    location: 'Mumbai',
    description: 'Looking for construction helpers for building project. Physical fitness required.',
    employer: 'Sharma Constructions',
    type: 'Contract',
    postedDate: '2025-09-28',
  },
  {
    id: 3,
    title: 'Delivery Driver',
    wage: '₹400/day',
    location: 'Delhi',
    description: 'Need delivery drivers with two-wheeler. Fuel provided.',
    employer: 'Quick Deliver Co.',
    type: 'Part-time',
    postedDate: '2025-09-26',
  },
  {
    id: 4,
    title: 'Factory Worker',
    wage: '₹550/day',
    location: 'Pune',
    description: 'Factory production line work. Shifts available.',
    employer: 'Modern Industries',
    type: 'Full-time',
    postedDate: '2025-09-27',
  },
];

const mockWorkers = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    skills: ['Construction', 'Carpentry'],
    rating: 4.5,
    location: 'Mumbai',
    experience: '5 years',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    skills: ['Farming', 'Gardening'],
    rating: 4.8,
    location: 'Pune',
    experience: '3 years',
  },
  {
    id: 3,
    name: 'Amit Patel',
    skills: ['Driving', 'Delivery'],
    rating: 4.2,
    location: 'Delhi',
    experience: '2 years',
  },
];

const mockApplications = [
  {
    id: 1,
    jobId: 1,
    jobTitle: 'Farm Labour',
    status: 'Pending',
    appliedDate: '2025-09-28',
  },
  {
    id: 2,
    jobId: 4,
    jobTitle: 'Factory Worker',
    status: 'Accepted',
    appliedDate: '2025-09-27',
  },
];

export const fetchJobs = () => {
  return Promise.resolve({ data: mockJobs });
};

export const fetchJobById = (id) => {
  const job = mockJobs.find(job => job.id === parseInt(id));
  return Promise.resolve({ data: job });
};

export const fetchWorkers = () => {
  return Promise.resolve({ data: mockWorkers });
};

export const loginUser = (credentials) => {
  return Promise.resolve({
    data: {
      token: 'mock-token-' + Date.now(),
      user: {
        id: 1,
        name: credentials.email.split('@')[0],
        email: credentials.email,
        role: credentials.role || 'worker',
      },
    },
  });
};

export const registerUser = (userData) => {
  return Promise.resolve({
    data: {
      message: 'User registered successfully',
      user: {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        role: userData.role,
      },
    },
  });
};

export const postJob = (jobData) => {
  return Promise.resolve({
    data: {
      message: 'Job posted successfully',
      job: {
        id: Date.now(),
        ...jobData,
        postedDate: new Date().toISOString().split('T')[0],
      },
    },
  });
};

export const applyForJob = (jobId) => {
  return Promise.resolve({
    data: {
      message: 'Application submitted successfully',
      application: {
        id: Date.now(),
        jobId,
        status: 'Pending',
        appliedDate: new Date().toISOString().split('T')[0],
      },
    },
  });
};

export const fetchEmployerJobs = () => {
  return Promise.resolve({
    data: mockJobs.slice(0, 2),
  });
};

export const fetchWorkerApplications = () => {
  return Promise.resolve({
    data: mockApplications,
  });
};

export const fetchApplicantsForJob = (jobId) => {
  return Promise.resolve({
    data: mockWorkers.slice(0, 2),
  });
};

export const fetchAdminStats = () => {
  return Promise.resolve({
    data: {
      totalJobs: mockJobs.length,
      totalWorkers: mockWorkers.length,
      totalEmployers: 5,
      totalApplications: 12,
    },
  });
};

export default api;
