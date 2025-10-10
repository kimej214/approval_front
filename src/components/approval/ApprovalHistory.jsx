import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ApprovalStatusTable({ history: externalHistory }) {
  const { num } = useParams(); // URL에서 문서 번호 가져오기
  const [history, setHistory] = useState(externalHistory || []);

  // 상위에서 history가 갱신될 때마다 새로 반영
  useEffect(() => {
    setHistory(externalHistory || []);
  }, [externalHistory]);

  // num이 바뀌었을 때만 서버에서 최초 fetch
  useEffect(() => {
    if (num && (!externalHistory || externalHistory.length === 0)) {
      const fetchHistory = async () => {
        try {
          const res = await fetch(
            `http://localhost:8080/api/approval/${num}/history`,
            { credentials: "include" }
          );
          if (!res.ok) throw new Error("결재이력 불러오기 실패");
          const data = await res.json();
          setHistory(data);
        } catch (err) {
          console.error("히스토리 갱신 실패:", err);
        }
      };
      fetchHistory();
    }
  }, [num]);

  return (
    <div className="mb-8 rounded-xl border border-stone-200 bg-white shadow-sm">
      <div className="border-b border-stone-100 px-5 py-3">
        <h2 className="text-base font-semibold text-stone-900">문서상태</h2>
        <p className="mt-1 text-xs text-stone-500">
          * 상태는 시간 순서대로 표시됩니다.
        </p>
      </div>

      <div className="overflow-x-auto px-5 py-5">
        <table className="min-w-full border-collapse border border-stone-200 text-center text-sm">
          <thead className="bg-stone-50">
            <tr>
              <th className="border px-4 py-2">번호</th>
              <th className="border px-4 py-2">등록/결재자</th>
              <th className="border px-4 py-2">직급</th>
              <th className="border px-4 py-2">결재상태</th>
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-4 text-stone-500">
                  문서 작성중...
                </td>
              </tr>
            ) : (
              history.map((h) => (
                <tr key={h.his_num}>
                  <td className="border px-4 py-2">{h.his_num}</td>
                  <td className="border px-4 py-2">{h.proc_id}</td>
                  <td className="border px-4 py-2">{h.position_cd}</td>
                  <td className="border px-4 py-2">{h.status_code}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
