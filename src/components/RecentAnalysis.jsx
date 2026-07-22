import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import databaseService from "../appwrite/database";
import useAuth from "../context/useAuth";

function RecentAnalysis() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [analyses, setAnalyses] = useState([]);

    useEffect(() => {
        const fetchRecent = async () => {
            try {
                const response = await databaseService.getUserAnalyses(user.$id);

                const recent = response.documents
                    .sort(
                        (a, b) =>
                            new Date(b.$createdAt) -
                            new Date(a.$createdAt)
                    )
                    .slice(0, 4);

                setAnalyses(recent);
            } catch (error) {
                console.error(error);
            }
        };

        fetchRecent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (analyses.length === 0) {
    return (
        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-10  mt-20 text-center">

            <h2 className="text-2xl font-semibold text-[#f0f6fc]">
                No Recent Analyses
            </h2>

            <p className="mt-3 text-[#8b949e]">
                Analyze your first GitHub profile to see it appear here.
            </p>

        </div>
    );
}

    return (
        <section className="max-w-7xl mx-auto mt-16">

            <div className="flex items-center justify-between mb-8">

                <h2 className="text-2xl font-semibold text-[#f0f6fc]">
                    Recent Analyses
                </h2>

                <button
                    onClick={() => navigate("/history")}
                    className="text-[#58a6ff] font-medium hover:text-[#79c0ff] transition-colors"
                >
                    View All →
                </button>

            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                {analyses.map((item) => (

                    <div
                        key={item.$id}
                        onClick={() => navigate(`/history/${item.$id}`)}
                        className="
                            cursor-pointer
                            rounded-2xl
                            border
                            border-[#30363d]
                            bg-[#161b22]
                            p-5
                            transition-all
                            duration-300
                            ease-in-out
                            hover:-translate-y-2
                            hover:border-[#58a6ff]
                            hover:shadow-2xl
                        "
                    >

                        <img
                            src={item.avatarURL}
                            alt={item.profileName}
                            className="h-14 w-14 rounded-full border border-[#30363d]"
                        />

                        <h3 className="mt-4 text-lg font-semibold text-[#f0f6fc]">
                            {item.profileName}
                        </h3>

                        <p className="text-sm text-[#8b949e]">
                            @{item.githubUsername}
                        </p>

                        <div className="mt-5 border-t border-[#30363d] pt-4">

                            <p className="text-xs text-[#8b949e]">
                                Last analyzed
                            </p>

                            <p className="mt-1 text-sm text-[#f0f6fc]">
                                {new Date(item.$createdAt).toLocaleDateString()}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default RecentAnalysis;