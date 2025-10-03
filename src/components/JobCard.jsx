import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="border border-gray-200 p-6 rounded-lg shadow-md hover:shadow-lg transition bg-white">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{job.title}</h2>
      <div className="space-y-2 text-gray-600 mb-4">
        <p className="flex items-center">
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="font-semibold">Location:</span> {job.location}
        </p>
        <p className="flex items-center">
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 4h12M6 8h12M12 20l-6-8h6a4 4 0 004-4"
            />
          </svg>
          <span className="font-semibold">Wage:</span> {job.wage}
        </p>
        <p className="flex items-center">
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span className="font-semibold">Employer:</span> {job.employer}
        </p>
      </div>
      <Link
        to={`/jobs/${job.id}`}
        className="inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
      >
        View Details
      </Link>
    </div>
  );
}

export default JobCard;
