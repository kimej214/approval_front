import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export function Login({ onClose }) {
  const { login } = useAuth(); // AuthProvider의 login 함수 가져오기
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    // 프론트 입력값 검증
    if (!userName.trim() || !password.trim()) {
      alert("아이디와 비밀번호를 모두 입력해주세요.");
      return;
    }

    if (password.length < 4) {
      alert("비밀번호는 4자리 이상이어야 합니다.");
      return;
    }

    if (userName.length > 30 || password.length > 100) {
      alert("입력값이 너무 깁니다. 다시 확인해주세요.");
      return;
    }

    try {
      await login({ userName, password });
      onClose(); // 로그인 성공 시 모달 닫기
    } catch (err) {
      if (err.message.includes("Failed to fetch")) {
        alert("서버와의 연결이 원활하지 않습니다.");
      } else {
        alert("로그인 실패: " + err.message);
      }
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-6 relative">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
          로그인
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="아이디"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={handleLogin}
            className="w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
          >
            로그인
          </button>
          <button
            onClick={onClose}
            className="w-auto bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
