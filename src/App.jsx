import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoCard from "./components/RepoCard";
import Loader from "./components/Loader";
import useGithub from "./hooks/useGithub";
import "./App.css";

function App() {
  const {
    profile,
    repositories,
    loading,
    error,
    searchUser,
  } = useGithub();

  const [repoSearch, setRepoSearch] = useState("");
  const [sortBy, setSortBy] = useState("updated");

  const handleSearch = (username) => {
    setRepoSearch("");
    setSortBy("updated");
    searchUser(username);
  };

  const filteredRepositories = repositories.filter((repo) =>
    repo.name.toLowerCase().includes(repoSearch.toLowerCase())
  );

  const sortedRepositories = [...filteredRepositories].sort((a, b) => {
    if (sortBy === "stars") {
      return b.stargazers_count - a.stargazers_count;
    }

    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    return (
      new Date(b.updated_at) - new Date(a.updated_at)
    );
  });

  return (
    <div className="app">
      <div className="container">

        <header className="header">
          <h1>GitHub Profile Finder</h1>

          <p className="subtitle">
            Search GitHub users and explore their profiles
            and repositories
          </p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading}/>

        {loading && <Loader />}

        {!loading && error && (
          <div className="error-box">
            <h3>Oops!</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && profile && (
          <>
            <ProfileCard profile={profile} />

            <section className="repositories-section">

              <div className="repositories-header">
                <h2>Repositories</h2>

                <a
                  href={`https://github.com/${profile.login}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-all-button"
                >
                  View All
                </a>
              </div>

              {repositories.length > 0 && (
                <div className="repo-controls">

                  <input
                    type="text"
                    placeholder="Search repositories..."
                    value={repoSearch}
                    onChange={(e) =>
                      setRepoSearch(e.target.value)
                    }
                    className="repo-search"
                  />

                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value)
                    }
                    className="sort-select"
                  >
                    <option value="updated">
                      Recently Updated
                    </option>

                    <option value="stars">
                      Most Stars
                    </option>

                    <option value="name">
                      Name
                    </option>
                  </select>

                </div>
              )}

              {repositories.length > 0 ? (
                sortedRepositories.length > 0 ? (
                  <div className="repositories-grid">
                    {sortedRepositories.map((repo) => (
                      <RepoCard
                        key={repo.id}
                        repo={repo}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="no-repos">
                    <p>No matching repositories found.</p>
                  </div>
                )
              ) : (
                <div className="no-repos">
                  <p>No public repositories found.</p>
                </div>
              )}

            </section>
          </>
        )}
      </div>
    </div>
  );
}

export default App;