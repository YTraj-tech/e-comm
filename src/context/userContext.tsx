import { createContext, useContext, useState } from "react";
import { PORT } from "@/lib/RunningPort";

interface IUserContext {
  user: string | null;
  loading: boolean;
  btnloading: boolean;
  isAuth: boolean;
  loginUser: (email: string) => Promise<any>;
}

const UserContext = createContext<IUserContext | undefined>(undefined);

interface IChildren {
  children: React.ReactNode;
}

export const UserProvider = ({ children }: IChildren) => {
  const [user, setUser] = useState<string | null>(null);
  const [btnloading, setBtnLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  const loginUser = async (email: string) => {
    try {
      setBtnLoading(true);

      const response = await fetch(`${PORT}/api/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json();

      // Update states properly
      setUser(data.email);
      setIsAuth(true);
      localStorage.setItem("email", data.email);

      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <UserContext.Provider
      value={{ user, loading, btnloading, isAuth, loginUser }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const userData = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
};