import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userData } from "@/context/userContext";

const Login = () => {
  const { loginUser, btnloading } = userData();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email) return;

    const data = await loginUser(email);

    if (data) {
      navigate("/verify");
    }
  };

  return (
    <div className="flex flex-col gap-4 p-10">
      <input
        type="email"
        placeholder="Enter email"
        className="border p-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={handleLogin}
        disabled={btnloading}
        className="bg-black text-white p-2"
      >
        {btnloading ? "Loading..." : "Login"}
      </button>
    </div>
  );
};

export default Login;