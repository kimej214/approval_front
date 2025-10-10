import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function ApprovalBasicInfo({ setHistory }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { num } = useParams(); // approvalDetail/:num 형태에서 num 가져오기
  const [form, setForm] = useState({
    num: "",
    writerId: "",
    title: "",
    content: "",
    statusCode: "TMP",
  });

  // 로그인 후 자동 임시글 불러오기
  useEffect(() => {
    if (user && !num) {
      const fetchDraft = async () => {
        try {
          const res = await fetch(
            `http://localhost:8080/api/approval/draft/${user.userId}`,
            { credentials: "include" }
          );

          if (res.status === 200) {
            const data = await res.json();
            console.log("임시글 불러옴:", data);
            setForm(data); // 기존 임시글로 폼 채우기
          } else if (res.status === 204) {
            // 임시글 없음 → nextNum 불러오기
            const next = await fetch(
              "http://localhost:8080/api/approval/nextNum",
              {}
            );
            const numData = await next.json();
            setForm((prev) => ({
              ...prev,
              num: numData.nextNum,
              writerId: user.userId,
            }));
          }
        } catch (err) {
          console.error("임시글 불러오기 실패:", err);
        }
      };
      fetchDraft();
    }
  }, [user, num]);

  // 상세 모드: 기존 글 불러오기
  useEffect(() => {
    if (num) {
      const fetchDetail = async () => {
        try {
          const res = await fetch(`http://localhost:8080/api/approval/${num}`, {
            credentials: "include",
          });
          const data = await res.json();
          setForm(data);
        } catch (err) {
          console.error("상세 불러오기 실패:", err);
        }
      };
      fetchDetail();
    }
  }, [num]);

  // 입력 변경 핸들러
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // 임시저장
  const handleTempSave = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/approval/insert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ...form, statusCode: "TMP" }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        alert("임시저장 완료");
        // 저장된 글 번호로 다시 세팅 (화면 유지)
        setForm((prev) => ({ ...prev, num: data.num }));
      } else {
        alert("임시저장 실패");
      }
    } catch (err) {
      console.error("임시저장 오류:", err);
    }
  };

  // 결재요청 (TMP → PND 업데이트)
  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/approval/submit", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();

      if (res.ok && data.success) {
        alert("결재 요청되었습니다.");

        // 결재요청 완료 후 상세화면으로 이동
        navigate(`/approvalDetail/${data.num}`);
      } else {
        alert(data.message || "결재요청 실패");
      }
    } catch (err) {
      console.error("결재요청 오류:", err);
    }
  };

  // 결재 승인 + 히스토리 즉시 갱신
  const handleApprove = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/approval/${form.num}/status/APR`,
        { method: "PUT", credentials: "include" }
      );
      const data = await res.json();

      if (res.ok && data.success) {
        const status = data.appliedStatus; // 백엔드에서 반환한 nextStatus

        if (status === "PND") {
          alert("결재 요청이 완료되었습니다."); // 사원·대리
        } else if (status === "APR") {
          alert("중간 결재 승인이 완료되었습니다."); // 과장
        } else if (status === "CMP") {
          alert("최종 결재 승인이 완료되었습니다."); // 부장
        } else if (status === "REJ") {
          alert("문서가 반려되었습니다."); // 반려
        } else {
          alert("결재 상태를 확인할 수 없습니다.");
        }

        // 히스토리 즉시 갱신
        const historyRes = await fetch(
          `http://localhost:8080/api/approval/${form.num}/history`,
          { credentials: "include" }
        );
        const historyData = await historyRes.json();

        // setHistory가 ApprovalBasicInfo엔 없음
        // 따라서 → 상위(ApprovalForm)에서 상태를 관리하도록 구조 변경
        setHistory(historyData);
      }
    } catch (err) {
      console.error("결재 승인 오류:", err);
    }
  };

  // 반려
  const handleReject = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/approval/${form.num}/status/REJ`,
        { method: "PUT", credentials: "include" }
      );
      const data = await res.json();

      if (res.ok && data.success) {
        alert("결재 문서가 반려되었습니다.");

        // 반려 후 즉시 히스토리 새로고침
        const historyRes = await fetch(
          `http://localhost:8080/api/approval/${form.num}/history`,
          { credentials: "include" }
        );
        const historyData = await historyRes.json();
        setHistory(historyData);
      } else {
        alert("반려 처리 실패");
      }
    } catch (err) {
      console.error("반려 오류:", err);
    }
  };

  // 취소 (목록으로 이동)
  const handleCancel = () => {
    if (window.confirm("작성 중인 내용을 취소하시겠습니까?")) {
      navigate("/approvalList");
    }
  };

  return (
    <div className="mb-8 rounded-xl border border-stone-200 bg-white shadow-sm">
      <div className="border-b border-stone-100 px-5 py-3">
        <h2 className="text-base font-semibold text-stone-900">기본 정보</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 px-5 py-5">
        {/* 글번호 */}
        <div className="flex items-center gap-4">
          <label className="w-28 text-sm text-stone-600">글번호</label>
          <input
            type="text"
            value={form.num || "-"}
            disabled
            className="w-full rounded-lg border border-stone-300 bg-stone-100 px-3 py-2 text-sm"
          />
        </div>

        {/* 작성자 */}
        <div className="flex items-center gap-4">
          <label className="w-28 text-sm text-stone-600">작성자</label>
          <input
            type="text"
            value={user?.username || ""}
            disabled
            className="w-full rounded-lg border border-stone-300 bg-stone-100 px-3 py-2 text-sm"
          />
        </div>

        {/* 제목 */}
        <div className="flex items-center gap-4">
          <label className="w-28 text-sm text-stone-600">제목</label>
          <input
            name="title"
            type="text"
            value={form.title || ""}
            onChange={handleChange}
            disabled={!!num} // 상세 모드에서는 수정 불가
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>

        {/* 내용 */}
        <div className="flex items-start gap-4">
          <label className="w-28 text-sm text-stone-600 leading-7">내용</label>
          <textarea
            name="content"
            rows={6}
            value={form.content || ""}
            onChange={handleChange}
            disabled={!!num} // 상세 모드에서는 수정 불가
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>

        {/* 버튼 */}
        <div className="mt-2 flex justify-end gap-2">
          {!num ? (
            // 등록 모드
            <>
              <button
                onClick={handleCancel}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:bg-stone-50"
              >
                취소
              </button>
              <button
                onClick={handleTempSave}
                className="rounded-lg bg-red-900 px-4 py-2 text-sm text-white hover:opacity-90"
              >
                임시저장
              </button>
              <button
                onClick={handleSubmit}
                className="rounded-lg bg-green-900 px-4 py-2 text-sm text-white hover:opacity-90"
              >
                결재
              </button>
            </>
          ) : (
            // 상세 모드
            <>
              <button
                onClick={handleCancel}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:bg-stone-50"
              >
                취소
              </button>
              <button
                onClick={handleReject}
                className="rounded-lg bg-blue-900 px-4 py-2 text-sm text-white hover:opacity-90"
              >
                반려
              </button>
              <button
                onClick={handleApprove}
                className="rounded-lg bg-green-900 px-4 py-2 text-sm text-white hover:opacity-90"
              >
                결재
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
