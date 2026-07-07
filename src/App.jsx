import { useState } from 'react'
import SearchBar from './components/SearchBar'
import ProfileCard from './components/ProfileCard'
import RepoList from './components/RepoList'
// import { testGemini } from './services/geminiAPI'
import './App.css'
import AIAnalysis from './components/AIAnalysis'
import { analyzeGithubProfile } from './services/geminiAPI'

function App() {
  const[username , setUsername] = useState("")
  const[profile , setProfile] = useState(null)
  // const[repoURL , setRepoURL] = useState(null)
  const[repos , setRepos] = useState([])
  const [loading, setLoading] = useState(false);
  const [analysis , setAnalysis] = useState("");


  function fetchProfile() {
  if (username.trim() === "") return;
  setLoading(true);
  fetch(`https://api.github.com/users/${username}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("User not found");
      }
      return response.json();
    })
    .then((data) => {
      setProfile(data);
      fetchRepos(data);
    })
    .catch((error) => {
      console.log(error);
      setLoading(false);
    });
}

function fetchRepos(profileData) {
  fetch(profileData.repos_url)
  .then((response) => {
      if (!response.ok) {
        throw new Error("Repositories not found");
      }

      return response.json();
    })
    .then((data) => {
      setRepos(data);
      analyzeGithubProfile(profileData, data)
        .then((analysis) => {
          setAnalysis(analysis);
          setLoading(false);
        })
        .catch((error) => {
          console.log(error);
          setLoading(false);
        });
    })
    .catch((error) => {
      console.log(error);
      setLoading(false);
    });
}

return (
  <div className="min-h-screen bg-linear-to-br from-[#013e37] via-[#02584d] to-[#012b25]">
    <h1 className="bg-[#ffefb3] py-6 text-center text-6xl md:text-7xl font-extrabold tracking-wide text-[#013e37] shadow-lg">
      GitHub Analyzer
    </h1>
 
{loading && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
    <div className="h-14 w-14 animate-spin rounded-full border-4 border-yellow-300 border-t-transparent"></div>
  </div>
)}
    <div className="mx-auto max-w-7xl px-6 py-10">
      <SearchBar
        username={username}
        setUsername={setUsername}
        fetchProfile={fetchProfile}
      />

      <ProfileCard
        profile={profile}
      />

      <RepoList repos={repos} />
      {/* <button onClick={testGemini}>Hello</button> */}
      <AIAnalysis analysis={analysis}/>
    </div>
  </div>
)
}

export default App
