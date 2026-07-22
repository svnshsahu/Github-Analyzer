function RepoCard({ repo }) {
    return (
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 transition-all duration-300 hover:border-[#58a6ff] hover:-translate-y-1">

            <h2 className="text-xl font-semibold text-[#58a6ff] wrap-break-word">
                {repo.name}
            </h2>

            <p className="mt-3 min-h-18 text-[#8b949e] leading-6">
                {repo.description || "No description available."}
            </p>

            <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#c9d1d9]">

                <span className="flex items-center gap-1">
                    💻 {repo.language || "Not Specified"}
                </span>

                <span className="flex items-center gap-1">
                    ⭐ {repo.stargazers_count}
                </span>

                <span className="flex items-center gap-1">
                    🍴 {repo.forks_count}
                </span>

            </div>

            <div className="mt-5 border-t border-[#30363d] pt-4">

                <p className="text-sm text-[#8b949e]">
                    Updated {new Date(repo.updated_at).toLocaleDateString()}
                </p>

            </div>

            <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center rounded-md border border-[#30363d] bg-[#21262d] px-4 py-2 text-sm font-medium text-[#f0f6fc] transition-colors hover:border-[#58a6ff] hover:bg-[#30363d]"
            >
                View Repository
            </a>

        </div>
    );
}

export default RepoCard;