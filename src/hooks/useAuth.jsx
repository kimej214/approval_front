import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null); // {id, name, role}

  // 앱 시작 시 세션 확인
  useEffect(() => {
    fetch("http://localhost:8080/api/auth/me", {
      method: "GET",
      credentials: "include", // ✅ 세션 쿠키 포함
    })
      .then((res) => {
        if (!res.ok) throw new Error("세션 없음");
        return res.json();
      })
      .then((data) => {
        setIsAuth(true);
        setUser(data); // {id, name, role}
      })
      .catch(() => {
        setIsAuth(false);
        setUser(null);
      });
  }, []);

  // 로그인
  const login = async (credentials) => {
    const res = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // ✅ 로그인 시에도 쿠키 저장
      body: JSON.stringify(credentials),
    });

    if (!res.ok) throw new Error("로그인 실패");

    const data = await res.json(); // {id, name, role}
    setIsAuth(true);
    setUser(data);
  };

  // 로그아웃
  const logout = async () => {
    await fetch("http://localhost:8080/api/auth/logout", {
      method: "POST",
      credentials: "include", // ✅ 세션 쿠키 포함해서 요청
    });

    setIsAuth(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuth, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
