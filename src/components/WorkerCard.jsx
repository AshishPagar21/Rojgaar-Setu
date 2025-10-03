function WorkerCard({ worker }) {
  return (
    <div className="border border-gray-200 p-6 rounded-lg shadow-md hover:shadow-lg transition bg-white">
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
          {worker.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">{worker.name}</h3>
          <p className="text-gray-600">{worker.location}</p>
        </div>
      </div>

      <div className="space-y-2 text-gray-600 mb-4">
        <p>
          <span className="font-semibold">Skills:</span>{' '}
          {worker.skills.join(', ')}
        </p>
        <p>
          <span className="font-semibold">Experience:</span> {worker.experience}
        </p>
        <div className="flex items-center">
          <span className="font-semibold mr-2">Rating:</span>
          <div className="flex items-center">
            <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
            <span className="ml-1">{worker.rating}</span>
          </div>
        </div>
      </div>

      <button className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
        Contact Worker
      </button>
    </div>
  );
}

export default WorkerCard;
