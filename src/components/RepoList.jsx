import RepoCard from "./RepoCard";

function RepoList({ repositories }) {
    if (!repositories.length) return null;

    return (
        <div className="max-w-7xl mx-auto mt-10">
            <h2 className="text-3xl font-bold mb-6">
                Repositories ({repositories.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {repositories.map((repo) => (
                    <RepoCard
                        key={repo.id}
                        repo={repo}
                    />
                ))}
            </div>
        </div>
    );
}

export default RepoList;