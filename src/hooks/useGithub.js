import { useState } from "react";

function useGithub() {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchUser = async (username) => {
    try {
      setLoading(true);
      setError("");
      setProfile(null);
      setRepositories([]);

      const profileResponse = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (profileResponse.status === 404) {
        throw new Error("GitHub user not found.");
      }

      if (!profileResponse.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      const profileData = await profileResponse.json();

      const repositoriesResponse = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
      );

      if (!repositoriesResponse.ok) {
        throw new Error("Unable to load repositories.");
      }

      const repositoriesData = await repositoriesResponse.json();

      setProfile(profileData);
      setRepositories(repositoriesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    profile,
    repositories,
    loading,
    error,
    searchUser,
  };
}

export default useGithub;