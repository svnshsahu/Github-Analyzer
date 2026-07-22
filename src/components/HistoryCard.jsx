import { useNavigate } from "react-router-dom";

function HistoryCard({ analysis, onDelete }) {
    const navigate = useNavigate();

    return (
        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#58a6ff]">

            {/* Mobile -> Column | Desktop -> Row */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                {/* Profile */}
                <div className="flex items-center gap-4 min-w-0">

                    <img
                        src={analysis.avatarURL}
                        alt={analysis.profileName}
                        className="h-16 w-16 rounded-full border border-[#30363d] shrink-0"
                    />

                    <div className="min-w-0">

                        <h2 className="text-xl font-semibold text-[#f0f6fc] wrap-break-word">
                            {analysis.profileName}
                        </h2>

                        <p className="mt-1 text-[#58a6ff] break-all">
                            @{analysis.githubUsername}
                        </p>

                        <p className="mt-2 text-sm text-[#8b949e] wrap-break-word">
                            Analyzed on{" "}
                            {new Date(analysis.$createdAt).toLocaleString()}
                        </p>

                    </div>

                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">

                    <button
                        onClick={() => navigate(`/history/${analysis.$id}`)}
                        className="w-full md:w-auto rounded-md border border-[#30363d] bg-[#21262d] px-5 py-2 text-sm font-medium text-[#f0f6fc] transition hover:border-[#58a6ff] hover:bg-[#30363d]"
                    >
                        View Analysis
                    </button>

                    <button
                        onClick={() => onDelete(analysis.$id)}
                        className="w-full md:w-auto rounded-md border border-[#da3633] bg-transparent px-5 py-2 text-sm font-medium text-[#f85149] transition hover:bg-[#da3633] hover:text-white"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
}

export default HistoryCard;