import { useState } from "react";
import ApprovalStatusTable from "./ApprovalStatusTable";
import ApprovalBasicInfo from "./ApprovalBasicInfo";
import ApprovalHistory from "./ApprovalHistory";
import { useParams } from "react-router-dom";

export default function ApprovalForm() {
  const [history, setHistory] = useState([]); // 히스토리 상태 상위에서 관리
  const { num } = useParams(); // URL 파라미터
  const isDetail = !!num; // 상세 모드 여부

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-center text-2xl font-bold text-stone-900">
        {isDetail ? "결재 처리" : "결재 등록"}
      </h1>

      {/* 상세 모드에서만 결재 상태 표시 */}
      {isDetail && <ApprovalStatusTable />}

      {/* 기본 정보 입력 (결재·반려 시 히스토리 갱신 위해 setHistory 전달) */}
      <ApprovalBasicInfo setHistory={setHistory} />

      {/* 문서상태: 등록/상세 공통 표시 */}
      <ApprovalHistory history={history} />
    </div>
  );
}
