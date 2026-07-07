function SearchBar({ username, setUsername, fetchProfile }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <h1 className="max-w-3xl text-center text-4xl font-bold text-white leading-tight">
                Enter your GitHub username to view profile information and repositories
            </h1>

            <div className="mt-10 flex w-full max-w-xl gap-4">
                <input
                    type="text"
                    placeholder="Enter GitHub username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="flex-1 rounded-lg border border-gray-300 bg-[#1e293b] px-4 py-3 text-lg text-white outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 placeholder-gray-400"
                />

                <button
                    onClick={fetchProfile}
                    className="rounded-lg bg-indigo-600 px-6 py-3 text-lg font-semibold text-white transition-all duration-200 hover:bg-indigo-700 active:scale-95"
                >
                    Search
                </button>
            </div>
        </div>
    );
}

export default SearchBar;