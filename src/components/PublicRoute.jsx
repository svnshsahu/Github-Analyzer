import { Navigate } from "react-router-dom";
import useAuth from "../context/useAuth";

function PublicRoute({ children }) {

    const {
        loading,
        isAuthenticated,
    } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0d1117] flex items-center justify-center">

                <div className="flex flex-col items-center">

                    <div className="h-16 w-16 rounded-full border-4 border-[#30363d] border-t-[#58a6ff] animate-spin"></div>

                    <p className="mt-5 text-lg font-medium text-[#f0f6fc]">
                        Loading...
                    </p>

                </div>

            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;

}

export default PublicRoute;