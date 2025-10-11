import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ApprovalStatusTable() {
  const { num } = useParams();
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState({
    pending: false, // 결재대기 (PND)
    approving: false, // 결재중 (APR)
    complete: false, // 결재완료 (CMP)
  });

  // 히스토리 fetch
  useEffect(() => {
    if (!num) return;
    const fetchHistory = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/api/approval/${num}/history`,
          { credentials: "include" }
        );
        const data = await res.json();
        setHistory(data);

        // 상태 결정
        const codes = data.map((h) => h.statusCode);
        setStatus({
          pending: codes.includes("PND"),
          approving: codes.includes("APR"),
          complete: codes.includes("CMP"),
        });
      } catch (err) {
        console.error("결재 상태 불러오기 실패:", err);
      }
    };
    fetchHistory();
  }, [num]);

  return (
    <div className="mb-8 rounded-xl border border-stone-200 bg-white shadow-sm">
      {/* 상단 요약 */}
      <div className="border-b border-stone-100 px-5 py-3">
        <h2 className="text-base font-semibold text-stone-900">결재 상태</h2>
      </div>

      {/* 결재 단계 체크박스 */}
      <div className="overflow-x-auto px-5 py-5">
        <table className="min-w-full border-collapse border border-stone-200 text-center">
          <thead className="bg-stone-50">
            <tr>
              <th className="border px-4 py-3 text-sm font-semibold">
                결재대기
              </th>
              <th className="border px-4 py-3 text-sm font-semibold">결재중</th>
              <th className="border px-4 py-3 text-sm font-semibold">
                결재완료
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-4">
                <input
                  type="checkbox"
                  disabled
                  checked={status.pending}
                  className="h-5 w-5 text-amber-600"
                />
              </td>
              <td className="border px-4 py-4">
                <input
                  type="checkbox"
                  disabled
                  checked={status.approving}
                  className="h-5 w-5 text-blue-600"
                />
              </td>
              <td className="border px-4 py-4">
                <input
                  type="checkbox"
                  disabled
                  checked={status.complete}
                  className="h-5 w-5 text-green-600"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
