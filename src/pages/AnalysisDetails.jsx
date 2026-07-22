import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import databaseService from "../appwrite/database";
import AIAnalysis from "../components/AIAnalysis";

function AnalysisDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchAnalysis() {

            try {

                const document =
                    await databaseService.getAnalysis(id);

                setAnalysis({
                    ...document,
                    parsedAnalysis: JSON.parse(document.analysis),
                });

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }

        }

        fetchAnalysis();

    }, [id]);

    async function handleDelete() {

        try {

            await databaseService.deleteAnalysis(id);

            navigate("/history");

        } catch (error) {

            console.error(error);

        }

    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0d1117] flex items-center justify-center">

                <div className="flex flex-col items-center">

                    <div className="h-16 w-16 rounded-full border-4 border-[#30363d] border-t-[#58a6ff] animate-spin"></div>

                    <p className="mt-5 text-lg font-medium text-[#f0f6fc]">
                        Loading Analysis...
                    </p>

                </div>

            </div>
        );
    }

    return (

        <div className="min-h-screen bg-[#0d1117]">

            <div className="max-w-7xl mx-auto px-8 py-8">

                <div className="mb-8 flex items-center justify-between">

                    <button
                        onClick={() => navigate("/history")}
                        className="inline-flex items-center gap-2 rounded-md border border-[#30363d] bg-[#161b22] px-4 py-2 text-sm font-medium text-[#f0f6fc] transition-all duration-200 hover:border-[#58a6ff] hover:bg-[#21262d]"
                    >
                        ← Back to History
                    </button>

                    <button
                        onClick={handleDelete}
                        className="inline-flex items-center gap-2 rounded-md border border-[#da3633] bg-transparent px-4 py-2 text-sm font-medium text-[#f85149] transition-all duration-200 hover:bg-[#da3633] hover:text-white"
                    >
                        Delete Analysis
                    </button>

                </div>

                <div className="mb-8 rounded-xl border border-[#30363d] bg-[#161b22] p-6 flex items-center gap-5">

                    <img
                        src={analysis.avatarURL}
                        alt={analysis.profileName}
                        className="w-20 h-20 rounded-full border border-[#30363d]"
                    />

                    <div>

                        <h1 className="text-3xl font-bold text-[#f0f6fc]">
                            {analysis.profileName}
                        </h1>

                        <p className="text-[#58a6ff] text-lg">
                            @{analysis.githubUsername}
                        </p>

                        <p className="mt-2 text-[#8b949e]">
                            Analyzed on {new Date(analysis.$createdAt).toLocaleString()}
                        </p>

                    </div>

                </div>

                <AIAnalysis analysis={analysis.parsedAnalysis} />

            </div>

        </div>

    );

}

export default AnalysisDetails;