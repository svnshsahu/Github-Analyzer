function AIAnalysis({ analysis }) {
    if (!analysis) return null;

return (
    <div className="max-w-7xl mx-auto mt-10 space-y-8">

        {/* Header */}
        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">
            <h1 className="text-3xl font-bold text-[#f0f6fc]">
                AI GitHub Analysis
            </h1>

            <p className="mt-3 text-[#8b949e]">
                Comprehensive AI evaluation of your GitHub profile and repositories.
            </p>
        </div>

        {/* Rating */}
        <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-6 hover:border-[#2f81f7] transition-colors">

                <p className="text-sm uppercase tracking-wider text-[#8b949e]">
                    Overall Rating
                </p>

                <h2 className="mt-4 text-4xl font-bold text-[#f0f6fc]">
                    {analysis.overallRating}
                </h2>

            </div>

            <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-6 hover:border-[#2f81f7] transition-colors">

                <p className="text-sm uppercase tracking-wider text-[#8b949e]">
                    Developer Level
                </p>

                <h2 className="mt-4 text-3xl font-bold text-[#f0f6fc]">
                    {analysis.developerLevel}
                </h2>

            </div>

        </div>

        {/* Skills */}

        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">

            <h2 className="mb-6 text-2xl font-semibold text-[#f0f6fc]">
                Strongest Skills
            </h2>

            <div className="flex flex-wrap gap-3">

                {analysis.strongestSkills.map((skill) => (

                    <span
                        key={skill}
                        className="rounded-full border border-[#30363d] bg-[#21262d] px-4 py-2 text-sm text-[#58a6ff]"
                    >
                        {skill}
                    </span>

                ))}

            </div>

        </div>

        {/* Strengths & Weaknesses */}

        <div className="grid gap-8 lg:grid-cols-2">

            <div className="rounded-xl border border-[#238636] bg-[#161b22] p-8">

                <h2 className="mb-5 text-2xl font-semibold text-[#3fb950]">
                    Strengths
                </h2>

                <ul className="space-y-3">

                    {analysis.strengths.map((item) => (

                        <li key={item} className="flex gap-3 text-[#c9d1d9]">
                            <span className="text-[#3fb950]">✓</span>
                            <span>{item}</span>
                        </li>

                    ))}

                </ul>

            </div>

            <div className="rounded-xl border border-[#da3633] bg-[#161b22] p-8">

                <h2 className="mb-5 text-2xl font-semibold text-[#f85149]">
                    Weaknesses
                </h2>

                <ul className="space-y-3">

                    {analysis.weaknesses.map((item) => (

                        <li key={item} className="flex gap-3 text-[#c9d1d9]">
                            <span className="text-[#f85149]">✕</span>
                            <span>{item}</span>
                        </li>

                    ))}

                </ul>

            </div>

        </div>

        {/* Missing Skills */}

        <div className="rounded-xl border border-[#30363d]  bg-[#161b22] p-8">

            <h2 className="mb-6 text-2xl font-semibold text-white">
                Missing Skills
            </h2>

            <div className="flex flex-wrap gap-3">

                {analysis.missingSkills.map((skill) => (

                    <span
                        key={skill}
                        className="rounded-full  bg-[#21262d] px-4 py-2 border border-[#30363d] text-sm text-[#c9d1d9]"
                    >
                        {skill}
                    </span>

                ))}

            </div>

        </div>

        {/* Best Repository */}

        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">

            <h2 className="mb-4 text-2xl font-semibold text-[#f0f6fc]">
                Best Repository
            </h2>

            <div className="rounded-lg border border-[#30363d] bg-[#21262d] p-5">

                <p className="text-lg font-semibold text-[#58a6ff]">
                    {analysis.bestRepository}
                </p>

            </div>

        </div>

        {/* Resume & Interview */}

        <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">

                <h2 className="mb-4 text-2xl font-semibold text-[#58a6ff]">
                    Resume Readiness
                </h2>

                <p className="leading-8 text-[#c9d1d9]">
                    {analysis.resumeReadiness}
                </p>

            </div>

            <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">

                <h2 className="mb-4 text-2xl font-semibold text-[#58a6ff]">
                    Interview Readiness
                </h2>

                <p className="leading-8 text-[#c9d1d9]">
                    {analysis.interviewReadiness}
                </p>

            </div>

        </div>

        {/* Suggestions */}

        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">

            <h2 className="mb-6 text-2xl font-semibold text-[#f0f6fc]">
                AI Suggestions
            </h2>

            <div className="space-y-4">

                {analysis.suggestions.map((item) => (

                    <div
                        key={item}
                        className="rounded-lg border border-[#30363d] bg-[#21262d] p-5 hover:border-[#2f81f7] transition-colors"
                    >
                        <p className="text-[#c9d1d9]">
                            {item}
                        </p>
                    </div>

                ))}

            </div>

        </div>

        {/* Summary */}

        <div className="rounded-xl border border-[#30363d]  bg-[#161b22] p-8  ">

            <h2 className="mb-6 text-2xl font-semibold text-[#f0f6fc]">
                Final Summary
            </h2>

            <p className="leading-8 text-[#c9d1d9]">
                {analysis.finalSummary}
            </p>

        </div>

    </div>
);
}

export default AIAnalysis;