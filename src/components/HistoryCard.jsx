import { useNavigate } from "react-router-dom";

function HistoryCard({ analysis, onDelete }) {

    const navigate = useNavigate();

    return (

        <div className="flex items-center justify-between rounded-xl border border-[#30363d] bg-[#161b22] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#58a6ff]">

            <div className="flex items-center gap-5">

                <img
                    src={analysis.avatarURL}
                    alt={analysis.profileName}
                    className="h-16 w-16 rounded-full border border-[#30363d]"
                />

                <div>

                    <h2 className="text-xl font-semibold text-[#f0f6fc]">
                        {analysis.profileName}
                    </h2>

                    <p className="mt-1 text-[#58a6ff]">
                        @{analysis.githubUsername}
                    </p>

                    <p className="mt-2 text-sm text-[#8b949e]">
                        Analyzed on{" "}
                        {new Date(analysis.$createdAt).toLocaleString()}
                    </p>

                </div>

            </div>

        <div className="flex gap-3">

            <button
                onClick={() => navigate(`/history/${analysis.$id}`)}
                className="rounded-md border border-[#30363d] bg-[#21262d] px-5 py-2 text-sm font-medium text-[#f0f6fc] transition hover:border-[#58a6ff] hover:bg-[#30363d]"
            >
                View Analysis
            </button>

            <button
                onClick={() => onDelete(analysis.$id)}
                className="rounded-md border border-[#da3633] bg-transparent px-5 py-2 text-sm font-medium text-[#f85149] transition hover:bg-[#da3633] hover:text-white"
            >
                Delete
            </button>

        </div>

        </div>

    );

}

export default HistoryCard;