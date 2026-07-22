import { useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import ProfileCard from "../components/ProfileCard";
import RepoList from "../components/RepoList";
import AIAnalysis from "../components/AIAnalysis";
import Hero from "../components/Hero";
import RecentAnalysis from "../components/RecentAnalysis";

import githubService from "../services/github";
import geminiService from "../services/geminiAPI";

import databaseService from "../appwrite/database";
import useAuth from "../context/useAuth";

function Dashboard() {
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [repositories, setRepositories] = useState([]);
    const [analysis, setAnalysis] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [searched, setSearched] = useState(false);

    const handleSearch = async (username) => {
        if (!username.trim()) return;

        setLoading(true);
        setError("");

        setSearched(true);

        setProfile(null);
        setRepositories([]);
        setAnalysis(null);

        try {
            const { profile, repositories } =
                await githubService.getGithubData(username);

            setProfile(profile);
            setRepositories(repositories);

            const aiAnalysis =
                await geminiService.analyzeGithubProfile(
                    profile,
                    repositories
                );

            setAnalysis(aiAnalysis);

            await databaseService.saveAnalysis({
                userId: user.$id,
                githubUsername: profile.login,
                profileName: profile.name || profile.login,
                avatarURL: profile.avatar_url,
                updatedAtGit: profile.updated_at,
                analysis: JSON.stringify(aiAnalysis),
            });

        } catch (error) {
            console.error(error);
            setError(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0d1117] text-[#f0f6fc]">

            <Navbar />

            {!searched && (
                <div className="max-w-7xl mx-auto px-8">

                    <Hero user={user} />

                    <div className="-mt-2">
                        <SearchBar onSearch={handleSearch} />
                    </div>

                    <RecentAnalysis />

                </div>
            )}

            {searched && (
                <div className="max-w-7xl mx-auto px-8 pt-8">

                    <SearchBar onSearch={handleSearch} />

                    {error && (
                        <div className="mt-8 rounded-lg border border-red-900 bg-red-950/30 p-4">
                            <h2 className="font-medium text-red-400">
                                {error}
                            </h2>
                        </div>
                    )}

                    <ProfileCard profile={profile} />

                    <RepoList repositories={repositories} />

                    <AIAnalysis analysis={analysis} />

                </div>
            )}

            {loading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1117]/80 backdrop-blur-md">

                    <div className="flex flex-col items-center">

                        <div className="h-16 w-16 rounded-full border-4 border-[#30363d] border-t-[#2f81f7] animate-spin"></div>

                        <p className="mt-5 text-lg font-medium text-[#f0f6fc]">
                            Analyzing GitHub Profile...
                        </p>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Dashboard;