import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function ApprovalBasicInfo({ isSubmitted, onSubmit }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { num } = useParams(); // ✅ /approvalDetail/:num 형태에서 num 가져오기
  const [form, setForm] = useState({
    num: "",
    writerId: "",
    title: "",
    content: "",
    statusCode: "TMP",
  });

  // ✅ 등록 모드: nextNum 불러오기
  useEffect(() => {
    if (!num) {
      const fetchNextNum = async () => {
        try {
          const res = await fetch("http://localhost:8080/api/approval/nextNum");
          const data = await res.json();
          setForm((prev) => ({
            ...prev,
            num: data.nextNum,
            writerId: user?.userId || "",
          }));
        } catch (err) {
          console.error("번호 불러오기 실패:", err);
        }
      };
      fetchNextNum();
    }
  }, [user, num]);

  // ✅ 상세 모드: 기존 글 불러오기
  useEffect(() => {
    if (num) {
      const fetchDetail = async () => {
        try {
          const res = await fetch(`http://localhost:8080/api/approval/${num}`);
          const data = await res.json();
          setForm(data);
        } catch (err) {
          console.error("상세 불러오기 실패:", err);
        }
      };
      fetchDetail();
    }
  }, [num]);

  // ✅ 입력 변경 핸들러
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ 임시저장
  const handleTempSave = async () => {
    const res = await fetch("http://localhost:8080/api/approval/insert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, statusCode: "TMP" }),
    });
    res.ok ? alert("임시저장 완료") : alert("임시저장 실패");
  };

  // ✅ 결재요청
  const handleSubmit = async () => {
    const res = await fetch("http://localhost:8080/api/approval/insert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, statusCode: "PND" }),
    });
    res.ok ? alert("결재요청 완료") : alert("결재요청 실패");
  };

  // ✅ 결재 승인
  const handleApprove = async () => {
    const res = await fetch(
      `http://localhost:8080/api/approval/${form.num}/status/APR`,
      { method: "PUT" }
    );
    res.ok ? alert("결재 승인 완료") : alert("결재 승인 실패");
  };

  // ✅ 반려
  const handleReject = async () => {
    const res = await fetch(
      `http://localhost:8080/api/approval/${form.num}/status/REJ`,
      { method: "PUT" }
    );
    res.ok ? alert("반려 완료") : alert("반려 실패");
  };

  // ✅ 취소 (목록으로 이동)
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
            value={form.writerId || user?.username || ""}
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
