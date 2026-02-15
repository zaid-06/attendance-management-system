import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { loginApi } from "../api/auth.api";
import BackToHome from "./BackToHome";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const handleSubmit = async () => {
    // try {
    //   const res = await loginApi({
    //     username,
    //     password,
    //   });

      localStorage.setItem("isLoggedIn", "true");
      // localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate(redirect, { replace: true });
    // } catch (err) {
    //   console.error(err);
    //   setError("Invalid username or password");
    // }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow w-80">
        <h2 className="text-xl font-bold text-center mb-4">
          Teacher Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-3"
        />

        {error && (
          <p className="text-red-500 text-sm mb-2">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>

        <div className="mt-4 flex justify-center">
          <BackToHome />
        </div>
      </div>
    </div>
  );
}
