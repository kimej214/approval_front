import { Navigate, Link, Route, Routes } from "react-router-dom";
import { ApprovalList } from "./components/approval/ApprovalList";
import ApprovalForm from "./components/approval/ApprovalForm";
import { Home } from "./components/main/Home";
import { useState } from "react";
import { useAuth } from "./hooks/useAuth";
import { Login } from "./components/login/Login";
import ApprovalBasicInfo from "./components/approval/ApprovalBasicInfo";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const { isAuth, logout } = useAuth(); // ✅ 로그아웃 버튼도 연결 가능

  return (
    <div>
      <nav className="bg-gray-600 text-white px-6 py-3 shadow-md">
        <ul className="flex justify-center space-x-6 text-3xl">
          {isAuth ? (
            <>
              <li onClick={logout} className="cursor-pointer">
                로그아웃
              </li>
              <li>
                <Link to="/approvalList">결재목록</Link>
              </li>
              <li>
                <Link to="/approvalForm">결재등록</Link>
              </li>
            </>
          ) : (
            <li onClick={() => setShowLogin(true)} className="cursor-pointer">
              로그인
            </li>
          )}
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        {/* 로그인해야 접근 가능한 페이지 */}
        <Route
          path="/approvalList"
          element={isAuth ? <ApprovalList /> : <Navigate to="/" />}
        />
        <Route
          path="/approvalForm"
          element={isAuth ? <ApprovalForm /> : <Navigate to="/" />}
        />

        {/* ✅ 상세 보기 라우트 추가 */}
        <Route
          path="/approvalDetail/:num"
          element={isAuth ? <ApprovalForm /> : <Navigate to="/" />}
        />

        {/* 없는 경로 */}
        <Route path="*" element={<div>Not found 404</div>} />
      </Routes>

      {/* 로그인 모달 */}
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
    </div>
  );
}

export default App;
