import { Mail, Shield, LogOut, User } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/global/userAuth";
import { getProfileApi } from "../../features/api/project";

const Profile = () => {
  const navigate = useNavigate();
  const { token, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      setLoading(true);
      try {
        const response = await getProfileApi(token);
        const userData = response.user;
        setProfile({
          username: userData.name?.toLowerCase().replace(/\s/g, "") || "user",
          email: userData.email,
          fullName: userData.name,
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile");
        if (err.response?.status === 401) {
          logout();
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, navigate, logout]); // removed authUser dependency

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="w-full min-h-[calc(100vh-73px)] bg-neutral-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg
            className="animate-spin h-8 w-8 text-red-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span className="text-neutral-600 text-sm font-medium">
            Loading profile...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full min-h-[calc(100vh-73px)] bg-neutral-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-sm shadow-md text-center">
          <p className="text-red-600 text-sm mb-4">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="text-neutral-600 underline text-sm"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="w-full min-h-[calc(100vh-73px)] bg-neutral-100 py-10 px-4 sm:px-6 lg:px-8 select-none flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white border border-neutral-200 shadow-xl p-6 md:p-8 rounded-sm grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Side: Avatar & Sign Out */}
        <div className="md:col-span-1 flex flex-col items-center justify-between text-center pb-6 md:pb-0 md:pr-6 border-b md:border-b-0 md:border-r border-neutral-100">
          <div className="flex flex-col items-center text-center space-y-3 w-full">
            <div className="w-24 h-24 bg-neutral-900 text-white rounded-full flex items-center justify-center font-black text-2xl tracking-tighter border-2 border-white shadow-md">
              {profile.fullName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h3 className="font-extrabold text-neutral-900 tracking-tight text-lg">
                {profile.fullName}
              </h3>
              <p className="text-neutral-400 text-xs font-semibold tracking-wider uppercase">
                @{profile.username}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-6 flex items-center justify-center space-x-2 w-full border border-neutral-200 hover:border-red-600 text-neutral-500 hover:text-red-600 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-200 rounded-sm cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Right Side: Profile Details */}
        <div className="md:col-span-2 space-y-6 text-left flex flex-col justify-center">
          <div>
            <h2 className="text-xl font-black text-neutral-900 tracking-tight uppercase">
              Profile Overview
            </h2>
            <p className="text-neutral-400 text-xs font-medium">
              Global design portfolio index account metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {/* Username */}
            <div className="space-y-1 p-4 bg-neutral-50 border border-neutral-100 rounded-sm">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                <User size={12} /> Username Handle
              </span>
              <p className="text-sm font-bold text-neutral-800">
                @{profile.username}
              </p>
            </div>

            {/* Email */}
            <div className="space-y-1 p-4 bg-neutral-50 border border-neutral-100 rounded-sm">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                <Mail size={12} /> Email Account
              </span>
              <p className="text-sm font-bold text-neutral-800">
                {profile.email}
              </p>
            </div>

            {/* Account Status */}
            <div className="space-y-1 p-4 bg-neutral-50 border border-neutral-100 rounded-sm">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                <Shield size={12} /> Access Tier Rank
              </span>
              <p className="text-sm font-bold text-[#E51B24] tracking-wider uppercase">
                Standard Member Account
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
