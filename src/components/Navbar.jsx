import { useNavigate } from "react-router-dom";
import { History, LogOut, Bot } from "lucide-react";

import authService from "../appwrite/auth";
import useAuth from "../context/useAuth";

function Navbar() {
    const navigate = useNavigate();

    const { user, setUser, setIsAuthenticated } = useAuth();

    const handleLogout = async () => {
        try {
            await authService.logout();

            setUser(null);
            setIsAuthenticated(false);

            navigate("/login");
        } catch (error) {
            console.error(error);
        }
    };

    const initials = user?.name
        ?.split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <header className="sticky top-0 z-50 bg-[#010409] border-b border-[#30363d]">

            <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

                {/* Left */}

                <div
                    onClick={() => navigate("/")}
                    className="flex items-center gap-3 cursor-pointer"
                >

                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">

                        <Bot
                            size={22}
                            className="text-[#010409]"
                        />

                    </div>

                    <div>

                        <h1 className="text-white text-lg font-semibold">
                            GitHub AI Analyzer
                        </h1>

                    </div>

                </div>

                {/* Right */}

                <div className="flex items-center gap-3">

                    {/* User */}

                    <div className="hidden lg:flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[#21262d] transition">

                        <div className="w-9 h-9 rounded-full bg-[#30363d] flex items-center justify-center text-white text-sm font-semibold">

                            {initials}

                        </div>

                        <span className="text-[#f0f6fc] text-sm">
                            {user?.name}
                        </span>

                    </div>

                    {/* History */}

                    <button
                        onClick={() => navigate("/history")}
                        className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#21262d] border border-[#30363d] text-[#f0f6fc] hover:bg-[#30363d] transition"
                    >
                        <History size={16} />
                        History
                    </button>

                    {/* Logout */}

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-md text-white bg-red-600 hover:bg-red-500  transition"
                    >
                        <LogOut size={16} />
                        Logout
                    </button>

                </div>

            </div>

        </header>
    );
}

export default Navbar;