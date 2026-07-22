# 🤖 GitHub AI Analyzer

An AI-powered GitHub profile analyzer built with **React**, **Tailwind CSS**, the **GitHub REST API**, and **Google Gemini API**.

Enter any GitHub username to instantly view the user's profile, repositories, and an AI-generated analysis of their development skills, project quality, and improvement suggestions.

---

## ✨ Features

* 🔍 Search any public GitHub user
* 👤 View GitHub profile information
* 📂 Display up to 15 public repositories
* 🤖 AI-powered GitHub analysis using Google Gemini
* ⭐ Overall developer rating
* 📈 Developer level assessment
* 💪 Strongest technical skills
* ✅ Strengths and weaknesses
* 📚 Missing skills to learn
* 🏆 Best repository recommendation
* 🚀 Personalized improvement suggestions
* 📄 Resume readiness evaluation
* 💼 Interview readiness evaluation
* 📝 AI-generated developer summary
* 🎨 Modern responsive UI built with Tailwind CSS

---

## 🛠️ Tech Stack

* React
* JavaScript (ES6+)
* Tailwind CSS
* GitHub REST API
* Google Gemini API
* Vite

---

## 📸 Screenshots

Add screenshots of your application here.

Example:

* Home Page
* GitHub Profile
* Repository List
* AI Analysis Dashboard

---

## 🚀 Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project

```bash
cd github-ai-analyzer
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root.

```env
VITE_GEMINI_KEY=YOUR_GEMINI_API_KEY
```

---

## 🧠 How It Works

1. User enters a GitHub username.
2. The application fetches profile data using the GitHub API.
3. Public repositories are retrieved.
4. The profile and repository information are converted into a structured prompt.
5. Google Gemini analyzes the GitHub profile.
6. The AI returns a structured JSON response.
7. The application displays an interactive AI analysis dashboard.

---

## 📁 Project Structure

```text
src/
│
├── components/
│   ├── SearchBar.jsx
│   ├── ProfileCard.jsx
│   ├── RepoList.jsx
│   ├── RepoCard.jsx
│   └── AIAnalysis.jsx
│
├── services/
│   └── geminiAPI.js
│
├── App.jsx
└── main.jsx
```

---

## 🌟 Future Improvements

* Repository search and filtering
* Repository sorting (Stars, Forks, Recent Activity)
* GitHub contribution graph
* Language usage charts
* Repository statistics dashboard
* Export AI report as PDF
* Dark/Light theme switch
* AI chat about repositories
* AI comparison between two GitHub profiles
* Authentication using Appwrite
* Save previous analysis

---

## 📜 License

This project is open source and available under the MIT License.
