import { useState } from "react";
import { Eye, EyeOff, ArrowRight, ArrowLeft } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { registerApi } from "../api/auth";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    agreeToTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    // Clear error when user types
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.agreeToTerms) {
      setError("You must agree to the Terms of Service and Privacy Statement.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await registerApi(
        formData.username,
        formData.email,
        formData.password,
      );

      // Expected response: { message: "User created successfully", user: {...} }
      if (response && response.user) {
        navigate("/login");
      } else {
        setError("Registration failed. Please try again.");
      }
    } catch (err) {
      // Handle different error scenarios
      const errorMsg =
        err.response?.data?.message ||
        "Registration failed. Please check your details and try again.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-73px)] bg-neutral-100 flex items-center justify-center px-6 py-16 select-none">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 md:top-6 md:left-6 z-10 bg-white/90 backdrop-blur-sm hover:bg-white text-neutral-700 hover:text-neutral-900 rounded-full p-2 shadow-md transition-all duration-200 cursor-pointer"
        aria-label="Go back"
      >
        <ArrowLeft size={20} className="stroke-[2.5]" />
      </button>

      <div className="w-full max-w-xl bg-white border border-neutral-100 p-8 md:p-10 shadow-xl rounded-sm">
        {/* Header */}
        <div className="flex flex-col space-y-2 mb-8 text-left">
          <span className="text-red-600 font-black text-2xl tracking-tight">
            Gensler
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight">
            Create Your Account
          </h2>
          <p className="text-neutral-500 text-xs sm:text-sm font-medium">
            Join us to receive design updates, manage preferences, and store
            custom settings.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="flex flex-col space-y-1.5 text-left">
            <label className="text-[11px] font-black uppercase tracking-widest text-neutral-500">
              User Name
            </label>
            <input
              type="text"
              name="username"
              required
              value={formData.username}
              onChange={handleChange}
              placeholder="John"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 text-neutral-900 font-medium text-sm rounded-sm focus:outline-hidden focus:border-neutral-900 focus:bg-white transition-all duration-200"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col space-y-1.5 text-left">
            <label className="text-[11px] font-black uppercase tracking-widest text-neutral-500">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 text-neutral-900 font-medium text-sm rounded-sm focus:outline-hidden focus:border-neutral-900 focus:bg-white transition-all duration-200"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col space-y-1.5 text-left relative">
            <label className="text-[11px] font-black uppercase tracking-widest text-neutral-500">
              Choose Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full pl-4 pr-12 py-3 bg-neutral-50 border border-neutral-200 text-neutral-900 font-medium text-sm rounded-sm focus:outline-hidden focus:border-neutral-900 focus:bg-white transition-all duration-200"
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

          {/* Terms Checkbox */}
          <div className="flex items-start space-x-3 pt-1 text-left">
            <input
              type="checkbox"
              id="agreeToTerms"
              name="agreeToTerms"
              required
              checked={formData.agreeToTerms}
              onChange={handleChange}
              className="mt-1 w-4 h-4 rounded-xs border-neutral-300 text-red-600 focus:ring-red-500 accent-[#E51B24] cursor-pointer"
            />
            <label
              htmlFor="agreeToTerms"
              className="text-xs text-neutral-500 font-medium leading-relaxed"
            >
              I agree to the{" "}
              <a
                href="#terms"
                className="font-bold text-neutral-900 hover:underline"
              >
                Terms of Service
              </a>{" "}
              and acknowledge the processing parameters detailed in the{" "}
              <a
                href="#privacy"
                className="font-bold text-neutral-900 hover:underline"
              >
                Privacy Statement
              </a>
              .
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-red-600 text-xs text-center bg-red-50 p-2 rounded-sm">
              {error}
            </div>
          )}

          {/* Submit Button with Loading State */}
          <div className="pt-2">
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
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Login Redirect */}
        <div className="mt-8 pt-6 border-t border-neutral-100 text-center">
          <p className="text-xs text-neutral-500 font-medium">
            Already have an active corporate profile?{" "}
            <NavLink to={"/login"}>
              <span className="font-extrabold text-neutral-900 hover:text-red-600 transition-colors">
                Sign In here
              </span>
            </NavLink>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
