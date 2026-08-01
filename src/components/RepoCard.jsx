function RepoCard({ repo }) {
  const updatedDate = new Date(repo.updated_at).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  return (
    <div className="repo-card">
      <h3>{repo.name}</h3>

      <p className="repo-description">
        {repo.description || "No description available"}
      </p>

      <div className="repo-info">
        {repo.language && (
          <span className="repo-language">
            <span className="language-dot"></span>
            {repo.language}
          </span>
        )}

        <span>⭐ {repo.stargazers_count}</span>

        <span>🍴 {repo.forks_count}</span>
      </div>

      <p className="repo-updated">
        Updated {updatedDate}
      </p>

      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="repo-button"
      >
        View Repository →
      </a>
    </div>
  );
}

export default RepoCard;