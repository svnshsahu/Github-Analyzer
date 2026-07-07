function ProfileCard({ profile }) {
  if (!profile) {
    return (
      <h2 className="mt-10 text-center text-xl font-semibold text-gray-600">
        {/* yaha search for a guthub user jab galat ya khali username dale  */}
      </h2>
    );
  }

  return (
    <div className="mx-auto mt-10 max-w-md rounded-2xl bg-white p-8 shadow-xl border border-gray-200">
      <div className="flex flex-col items-center">
        <img
          src={profile.avatar_url}
          alt={profile.login}
          className="h-36 w-36 rounded-full border-4 border-indigo-500 shadow-md"
        />

        <h2 className="mt-5 text-3xl font-bold text-gray-800">
          {profile.name || "No Name"}
        </h2>

        <p className="text-lg text-gray-500">@{profile.login}</p>

        <p className="mt-4 text-center text-gray-600">
          {profile.bio || "No bio available."}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        <div className="rounded-lg bg-gray-100 p-3">
          <h3 className="text-2xl font-bold text-indigo-600">
            {profile.followers}
          </h3>
          <p className="text-sm text-gray-500">Followers</p>
        </div>

        <div className="rounded-lg bg-gray-100 p-3">
          <h3 className="text-2xl font-bold text-indigo-600">
            {profile.following}
          </h3>
          <p className="text-sm text-gray-500">Following</p>
        </div>

        <div className="rounded-lg bg-gray-100 p-3">
          <h3 className="text-2xl font-bold text-indigo-600">
            {profile.public_repos}
          </h3>
          <p className="text-sm text-gray-500">Repositories</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;