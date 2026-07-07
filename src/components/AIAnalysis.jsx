function AIAnalysis({ analysis }) {

  if (!analysis) {
    return (
null
    );
  }

  return (
    <div className="mt-12 rounded-2xl bg-[#0b1220] p-8 shadow-2xl">

      <h1 className="mb-8 text-center text-4xl font-bold text-yellow-300">
         AI GitHub Analysis
      </h1>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-2 text-xl font-semibold text-violet-400">
            Overall Rating
          </h2>
          <p className="text-3xl font-bold text-green-400">
            {analysis.overallRating}
          </p>
        </div>

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-2 text-xl font-semibold text-violet-400">
            Developer Level
          </h2>
          <p className="text-2xl text-white">
            {analysis.developerLevel}
          </p>
        </div>

      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-4 text-xl font-semibold text-green-400">
             Strongest Skills
          </h2>

          <ul className="space-y-2">
            {analysis.strongestSkills.map((skill) => (
              <li key={skill} className="rounded bg-[#24304d] p-2 text-white">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-4 text-xl font-semibold text-blue-400">
             Strengths
          </h2>

          <ul className="space-y-2">
            {analysis.strengths.map((item) => (
              <li key={item} className="rounded bg-[#24304d] p-2 text-white">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-4 text-xl font-semibold text-red-400">
             Weaknesses
          </h2>

          <ul className="space-y-2">
            {analysis.weaknesses.map((item) => (
              <li key={item} className="rounded bg-[#24304d] p-2 text-white">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-4 text-xl font-semibold text-orange-400">
             Missing Skills
          </h2>

          <ul className="space-y-2">
            {analysis.missingSkills.map((item) => (
              <li key={item} className="rounded bg-[#24304d] p-2 text-white">
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="mt-8 rounded-xl bg-[#162033] p-6">

        <h2 className="mb-3 text-2xl font-semibold text-yellow-300">
           Best Repository
        </h2>

        <p className="text-xl font-bold text-white">
          {analysis.bestRepository.name}
        </p>

        <p className="mt-2 text-gray-300">
          {analysis.bestRepository.reason}
        </p>

      </div>

      <div className="mt-8 rounded-xl bg-[#162033] p-6">

        <h2 className="mb-4 text-2xl font-semibold text-cyan-400">
           Suggestions
        </h2>

        <ul className="space-y-2">
          {analysis.suggestions.map((item) => (
            <li key={item} className="rounded bg-[#24304d] p-2 text-white">
              {item}
            </li>
          ))}
        </ul>

      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-3 text-xl font-semibold text-pink-400">
             Resume Readiness
          </h2>

          <p className="text-gray-300">
            {analysis.resumeReadiness}
          </p>
        </div>

        <div className="rounded-xl bg-[#162033] p-5">
          <h2 className="mb-3 text-xl font-semibold text-indigo-400">
             Interview Readiness
          </h2>

          <p className="text-gray-300">
            {analysis.interviewReadiness}
          </p>
        </div>

      </div>

      <div className="mt-8 rounded-xl bg-[#162033] p-6">

        <h2 className="mb-4 text-2xl font-semibold text-yellow-300">
           Final Summary
        </h2>

        <p className="leading-8 text-gray-300">
          {analysis.finalSummary}
        </p>

      </div>

    </div>
  );
}

export default AIAnalysis;