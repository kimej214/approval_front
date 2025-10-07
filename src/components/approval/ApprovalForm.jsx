import { useState } from "react";
import ApprovalStatusTable from "./ApprovalStatusTable";
import ApprovalBasicInfo from "./ApprovalBasicInfo";
import ApprovalHistory from "./ApprovalHistory";
import { useParams } from "react-router-dom";

export default function ApprovalForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { num } = useParams(); // ✅ URL 파라미터
  const isDetail = !!num; // 상세 모드 여부

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-center text-2xl font-bold text-stone-900">
        {isDetail ? "결재 처리" : "결재 등록"}
      </h1>

      {/* ✅ 상세 모드에서만 결재 상태 표시 */}
      {isDetail && <ApprovalStatusTable />}

      {/* ✅ 기본 정보 입력 */}
      <ApprovalBasicInfo
        isSubmitted={isSubmitted}
        onSubmit={() => setIsSubmitted(true)}
      />

      {/* ✅ 문서상태: 등록/상세 공통 표시 */}
      <ApprovalHistory />
    </div>
  );
}
