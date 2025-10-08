import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useEffect, useState } from "react";

export function ApprovalList() {
  const { user } = useAuth();
  const [approvals, setApprovals] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;
  const blockSize = 10; // ✅ 블록 크기 선언
  const navigate = useNavigate();

  const fetchApprovals = async (page = 1) => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/approval/list?page=${page}&size=${pageSize}`,
        { credentials: "include" } // ✅ 세션 쿠키 포함
      );
      const data = await res.json();
      // ✅ 백엔드 key에 맞게 수정
      setApprovals(data.approvals || []);
      setTotalPages(Math.ceil((data.totalCount || 0) / pageSize));
    } catch (err) {
      console.error("결재목록 불러오기 실패:", err);
    }
  };

  useEffect(() => {
    fetchApprovals(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  // ✅ 여기서 blockStart, blockEnd 계산
  const blockStart = Math.floor((currentPage - 1) / blockSize) * blockSize + 1;
  const blockEnd = Math.min(blockStart + blockSize - 1, totalPages);

  // -------------------------------
  // ✅ JSX return (blockStart 정의된 이후)
  // -------------------------------

  // ✅ 글 클릭 시 이동
  const handleRowClick = (num) => {
    navigate(`/approvalDetail/${num}`);
  };

  return (
    <div className="mx-auto max-w-[1200px] p-6">
      {/* 사용자 환영 */}
      <div className="mb-4 text-sm text-stone-600 text-left">
        {user ? (
          <>
            <span className="font-semibold text-stone-800">
              {user.username}({user.positionName})
            </span>
            님 환영합니다.
          </>
        ) : (
          "로그인 후 이용해주세요."
        )}
      </div>

      {/* 제목 */}
      <h1 className="text-2xl font-bold text-stone-900 mb-4 text-center">
        결재 목록
      </h1>

      {/* 테이블 */}
      <div className="overflow-x-auto rounded-xl border border-stone-200 shadow-sm">
        <table className="w-full border-collapse bg-white">
          <thead className="bg-stone-50">
            <tr className="text-stone-700">
              <th className="px-4 py-3 text-sm font-semibold">글번호</th>
              <th className="px-4 py-3 text-sm font-semibold">작성자</th>
              <th className="px-4 py-3 text-sm font-semibold">제목</th>
              <th className="px-4 py-3 text-sm font-semibold">등록일</th>
              <th className="px-4 py-3 text-sm font-semibold">결재일</th>
              <th className="px-4 py-3 text-sm font-semibold">결재자</th>
              <th className="px-4 py-3 text-sm font-semibold">결재상태</th>
            </tr>
          </thead>

          <tbody className="[&>tr:hover]:bg-stone-50 text-center">
            {approvals.map((a) => (
              <tr
                key={a.num}
                onClick={() => handleRowClick(a.num)}
                className="border-t border-stone-200"
              >
                <td className="px-4 py-3">{a.num}</td>
                <td className="px-4 py-3">{a.writerId}</td>
                <td className="px-4 py-3">{a.title}</td>
                <td className="px-4 py-3">{a.regDate || "-"}</td>
                <td className="px-4 py-3">{a.apprDate || "-"}</td>
                <td className="px-4 py-3">{a.approverId || "-"}</td>
                <td className="px-4 py-3">{a.statusCode || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 페이징 영역 */}
        <div className="flex justify-center gap-3 py-4">
          {/* 이전 블록 */}
          <button
            onClick={() => handlePageChange(blockStart - 1)}
            disabled={blockStart === 1}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            이전
          </button>

          {/* 페이지 번호 */}
          {Array.from({ length: blockEnd - blockStart + 1 }, (_, i) => {
            const page = blockStart + i;
            return (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-1 border rounded ${
                  currentPage === page
                    ? "bg-stone-800 text-white"
                    : "bg-white text-stone-800"
                }`}
              >
                {page}
              </button>
            );
          })}

          {/* 다음 블록 */}
          <button
            onClick={() => handlePageChange(blockEnd + 1)}
            disabled={blockEnd >= totalPages}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            다음
          </button>
        </div>
      </div>
    </div>
  );
}
