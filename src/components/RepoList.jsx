import RepoCard from './RepoCard'

function RepoList({ repos }) {
    return (
        <div className="mx-auto mt-12 max-w-7xl px-4">


            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {repos.slice(0, 12).map((repo) => {
                    return (
                        <RepoCard
                            key={repo.id}
                            repo={repo}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default RepoList;