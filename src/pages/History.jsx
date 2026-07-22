import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import databaseService from "../appwrite/database";
import useAuth from "../context/useAuth";
import HistoryCard from "../components/HistoryCard";

function History() {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleDelete = async (id) => {

        try {

            await databaseService.deleteAnalysis(id);

            setHistory((prev) =>
                prev.filter((item) => item.$id !== id)
            );

        } catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        async function fetchHistory() {

            try {

                const response = await databaseService.getUserAnalyses(user.$id);

                setHistory(response.documents);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }

        }

        if (user) {
            fetchHistory();
        }

    }, [user]);

if (loading) {
    return (
        <div className="min-h-screen bg-[#0d1117] flex items-center justify-center">

            <div className="flex flex-col items-center">

                <div className="h-16 w-16 rounded-full border-4 border-[#30363d] border-t-[#58a6ff] animate-spin"></div>

                <p className="mt-5 text-lg font-medium text-[#f0f6fc]">
                    Loading History...
                </p>

            </div>

        </div>
    );
}

    return (
        <div className="min-h-screen bg-[#0d1117]">

            <div className="max-w-7xl mx-auto px-8 py-10">

                <button
                    onClick={() => navigate("/")}
                    className="mb-8 inline-flex items-center gap-2 rounded-md border border-[#30363d] bg-[#161b22] px-4 py-2 text-sm font-medium text-[#f0f6fc] transition-all duration-200 hover:border-[#58a6ff] hover:bg-[#21262d]"
                >
                    ← Back to Home
                </button>

                <div className="mb-10">

                    <h1 className="text-4xl font-bold text-[#f0f6fc]">
                        Analysis History
                    </h1>

                    <p className="mt-2 text-[#8b949e]">
                        View all your previously analyzed GitHub profiles.
                    </p>

                </div>

                {
                    history.length === 0 ? (

                        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-10 text-center">

                            <p className="text-lg text-[#8b949e]">
                                No saved analyses found.
                            </p>

                        </div>

                    ) : (

                        <div className="space-y-5">

                            {
                                history.map((item) => (

                                    <HistoryCard
                                        key={item.$id}
                                        analysis={item}
                                        onDelete={handleDelete}
                                    />

                                ))
                            }

                        </div>

                    )
                }

            </div>

        </div>
    );

}

export default History;