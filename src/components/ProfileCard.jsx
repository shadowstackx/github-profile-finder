function ProfileCard({ profile }) {
  const joinedDate = new Date(profile.created_at).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <div className="profile-card">
      <img
        src={profile.avatar_url}
        alt={profile.login}
        className="avatar"
      />

      <h2>{profile.name || profile.login}</h2>

      <p className="username">@{profile.login}</p>

      <p className="bio">
        {profile.bio || "No bio available"}
      </p>

      <div className="profile-details">
        {profile.location && (
          <p>📍 {profile.location}</p>
        )}

        {profile.company && (
          <p>🏢 {profile.company}</p>
        )}

        {profile.blog && (
          <p>
            🌐{" "}
            <a
              href={
                profile.blog.startsWith("http")
                  ? profile.blog
                  : `https://${profile.blog}`
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.blog}
            </a>
          </p>
        )}

        <p>📅 Joined {joinedDate}</p>
      </div>

      <div className="stats">
        <div>
          <strong>{profile.public_repos}</strong>
          <span>Repositories</span>
        </div>

        <div>
          <strong>{profile.followers}</strong>
          <span>Followers</span>
        </div>

        <div>
          <strong>{profile.following}</strong>
          <span>Following</span>
        </div>

        <div>
          <strong>{profile.public_gists}</strong>
          <span>Gists</span>
        </div>
      </div>

      <a
        href={profile.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="github-button"
      >
        View GitHub Profile
      </a>
    </div>
  );
}

export default ProfileCard;