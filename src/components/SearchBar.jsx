import { useState } from "react";

function SearchBar({ onSearch }) {
    const [username, setUsername] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username.trim()) return;

        onSearch(username);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto mt-8 flex gap-4"
        >
            <input
                type="text"
                placeholder="Enter the GitHub username to analyze"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
                Search
            </button>
        </form>
    );
}

export default SearchBar;