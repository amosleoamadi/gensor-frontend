import { useState } from "react";
import { Eye, EyeOff, ArrowRight, ArrowLeft } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../global/userAuth";

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, error } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate("/"); // redirect after login
    }
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-73px)] bg-neutral-100 flex items-center justify-center px-6 py-16 select-none">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 md:top-6 md:left-6 z-10 bg-white/90 backdrop-blur-sm hover:bg-white text-neutral-700 hover:text-neutral-900 rounded-full p-2 shadow-md transition-all duration-200 cursor-pointer"
      >
        <ArrowLeft size={20} className="stroke-[2.5]" />
      </button>

      <div className="w-full max-w-md bg-white border border-neutral-100 p-8 md:p-10 shadow-xl rounded-sm">
        <div className="flex flex-col space-y-2 mb-8 text-left">
          <span className="text-red-600 font-black text-2xl tracking-tight">
            Gensler
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900">
            Welcome Back
          </h2>
          <p className="text-neutral-500 text-xs sm:text-sm">
            Sign in to access your dashboard insights.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col space-y-1.5 text-left">
            <label className="text-[11px] font-black uppercase tracking-widest text-neutral-500">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 transition"
            />
          </div>

          <div className="flex flex-col space-y-1.5 text-left">
            <div className="flex justify-between">
              <label className="text-[11px] font-black uppercase tracking-widest text-neutral-500">
                Password
              </label>
              <a
                href="#forgot"
                className="text-[11px] font-bold text-neutral-400 hover:text-red-600"
              >
                Forgot?
              </a>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-4 pr-12 py-3 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-red-600 text-xs text-center bg-red-50 p-2 rounded-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E51B24] hover:bg-[#b81219] text-white font-black text-xs tracking-widest uppercase py-3.5 rounded-sm transition-colors duration-300 shadow-md flex items-center justify-center space-x-2 cursor-pointer group disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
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
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-neutral-100 text-center">
          <p className="text-xs text-neutral-500">
            No account?{" "}
            <NavLink
              to="/register"
              className="font-extrabold text-neutral-900 hover:text-red-600"
            >
              Create an account
            </NavLink>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
