function ProfileCard({ profile }) {
    if (!profile) return null;

    return (
        <div className="max-w-7xl mx-auto mt-10 rounded-xl border border-[#30363d] bg-[#161b22] overflow-hidden">

            {/* Profile Header */}

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 p-8">

                <img
                    src={profile.avatar_url}
                    alt={profile.login}
                    className="w-24 h-24 rounded-full border border-[#30363d]"
                />

                <div className="flex-1 text-center md:text-left">

                    <h2 className="text-3xl font-bold text-[#f0f6fc]">
                        {profile.name || "No Name"}
                    </h2>

                    <p className="mt-1 text-lg text-[#8b949e]">
                        @{profile.login}
                    </p>

                    <p className="mt-4 max-w-3xl leading-7 text-[#c9d1d9]">
                        {profile.bio || "No bio available."}
                    </p>

                </div>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-3 gap-5 border-t border-[#30363d] p-6">

                <div className="rounded-lg border border-[#30363d] bg-[#21262d] p-5 text-center transition hover:border-[#58a6ff]">

                    <h3 className="text-3xl font-bold text-[#f0f6fc]">
                        {profile.followers}
                    </h3>

                    <p className="mt-2 text-sm text-[#8b949e]">
                        Followers
                    </p>

                </div>

                <div className="rounded-lg border border-[#30363d] bg-[#21262d] p-5 text-center transition hover:border-[#58a6ff]">

                    <h3 className="text-3xl font-bold text-[#f0f6fc]">
                        {profile.following}
                    </h3>

                    <p className="mt-2 text-sm text-[#8b949e]">
                        Following
                    </p>

                </div>

                <div className="rounded-lg border border-[#30363d] bg-[#21262d] p-5 text-center transition hover:border-[#58a6ff]">

                    <h3 className="text-3xl font-bold text-[#f0f6fc]">
                        {profile.public_repos}
                    </h3>

                    <p className="mt-2 text-sm text-[#8b949e]">
                        Repositories
                    </p>

                </div>

            </div>

            {/* Details */}

            <div className="grid gap-5 border-t border-[#30363d] p-6 md:grid-cols-3">

                <div className="rounded-lg border border-[#30363d] bg-[#21262d] p-5">

                    <p className="text-sm text-[#8b949e]">
                        Company
                    </p>

                    <h3 className="mt-2 font-semibold text-[#f0f6fc]">
                        {profile.company || "Not Available"}
                    </h3>

                </div>

                <div className="rounded-lg border border-[#30363d] bg-[#21262d] p-5">

                    <p className="text-sm text-[#8b949e]">
                        Location
                    </p>

                    <h3 className="mt-2 font-semibold text-[#f0f6fc]">
                        {profile.location || "Not Available"}
                    </h3>

                </div>

                <div className="rounded-lg border border-[#30363d] bg-[#21262d] p-5">

                    <p className="text-sm text-[#8b949e]">
                        Joined GitHub
                    </p>

                    <h3 className="mt-2 font-semibold text-[#f0f6fc]">
                        {new Date(profile.created_at).toLocaleDateString()}
                    </h3>

                </div>

            </div>

            {/* Button */}

            <div className="border-t border-[#30363d] p-6">

                <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md bg-[#238636] px-5 py-2.5 font-medium text-white transition hover:bg-[#2ea043]"
                >
                    View GitHub Profile
                </a>

            </div>

        </div>
    );
}

export default ProfileCard;