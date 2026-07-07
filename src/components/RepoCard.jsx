function RepoCard({ repo }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-indigo-700 wrap-break-word">
        {repo.name}
      </h2>

      <p className="mt-2 text-gray-600">
        <span className="font-semibold text-gray-800">Owner:</span>{" "}
        {repo.owner.login}
      </p>

      <p className="mt-4 text-gray-600 min-h-15">
        {repo.description || "No description available."}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-gray-100 p-3 text-center">
          <p className="text-lg font-bold text-yellow-500">
            ⭐ {repo.stargazers_count}
          </p>
          <p className="text-sm text-gray-500">Stars</p>
        </div>

        <div className="rounded-lg bg-gray-100 p-3 text-center">
          <p className="text-lg font-bold text-green-600">
            🍴 {repo.forks_count}
          </p>
          <p className="text-sm text-gray-500">Forks</p>
        </div>

        <div className="rounded-lg bg-gray-100 p-3 text-center">
          <p className="text-lg font-bold text-blue-600">
            💻 {repo.language || "N/A"}
          </p>
          <p className="text-sm text-gray-500">Language</p>
        </div>

        <div className="rounded-lg bg-gray-100 p-3 text-center">
          <p className="text-lg font-bold text-purple-600">
            👀 {repo.watchers_count}
          </p>
          <p className="text-sm text-gray-500">Watchers</p>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white transition duration-200 hover:bg-indigo-700"
        >
          View Repository
        </a>
      </div>
    </div>
  );
}

export default RepoCard;