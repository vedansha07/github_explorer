# GitHub Explorer

A responsive React application designed for searching GitHub users and exploring their public repositories. Built with a focus on performance and minimalist design, this application interfaces seamlessly with the GitHub REST API.

## Core Features

*   **Debounced Search:** Efficiently queries the GitHub API with a 400ms delay to prevent rate limit exhaustion during rapid input.
*   **Repository Exploration:** Detailed view of user repositories, extracting statistics including stars, forks, and primary languages.
*   **Infinite Scroll:** Native implementation using IntersectionObserver to dynamically load additional repositories without manual pagination inputs.
*   **Client-Side Filtering & Sorting:** Instantaneous repository sorting (by stars, forks, or updated time) and specific language filtering without superfluous network requests.
*   **Persistent Bookmarks:** Allows users to save repositories offline. Bookmark states are maintained and persisted across sessions utilizing browser localStorage.
*   **Unified Thematic Architecture:** Custom design token system built in Vanilla CSS, supporting fluid dynamic switching between Light and Dark modes.

## Technical Stack

*   **Framework:** React functional components and hooks
*   **Build Tool:** Vite
*   **Styling:** Pure CSS (CSS Variables, Flexbox, CSS Grid)
*   **API:** GitHub REST API v3

## Local Setup

### Prerequisites
*   Node.js installed locally.

### Installation

1.  Clone the repository:
    `git clone https://github.com/vedansha07/github_explorer.git`

2.  Navigate to the project directory:
    `cd github_explorer`

3.  Install dependencies:
    `npm install`

4.  Configure Environment Variables:
    Create a `.env` file in the root directory based on `.env.example` and insert your GitHub Personal Access Token to bypass standard rate limits.
    `VITE_GITHUB_TOKEN=your_personal_access_token`

5.  Start the development server:
    `npm run dev`

The application will be accessible locally at `http://localhost:5174/`.
