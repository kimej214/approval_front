export default function ApprovalHistory() {
  return (
    <div className="rounded-xl border border-stone-200 bg-white shadow-sm">
      <div className="border-b border-stone-100 px-5 py-3">
        <h3 className="text-base font-semibold text-stone-900">문서상태</h3>
      </div>

      <div className="mt-3 pl-5 text-left text-xs text-stone-500">
        * 상태는 시간 순서대로 표시됩니다.
      </div>

      <div className="overflow-x-auto px-5 py-5">
        <table className="min-w-full border-collapse">
          <thead className="bg-stone-50">
            <tr className="text-left text-stone-700">
              <th className="px-4 py-3 text-sm font-semibold">번호</th>
              <th className="px-4 py-3 text-sm font-semibold">등록/결재자</th>
              <th className="px-4 py-3 text-sm font-semibold">직급</th>
              <th className="px-4 py-3 text-sm font-semibold">결재상태</th>
            </tr>
          </thead>

          <tbody className="[&>tr:hover]:bg-stone-50">
            {/* 문서 작성중 표시 */}
            <tr className="border-t border-stone-200">
              <td colSpan={4} className="px-4 py-3 text-sm text-center">
                문서 작성중...
              </td>
            </tr>

            {/* 실제 히스토리 목록 */}
            <tr className="border-t border-stone-200">
              <td className="px-4 py-3 text-sm">1</td>
              <td className="px-4 py-3 text-sm">김철수</td>
              <td className="px-4 py-3 text-sm">사원</td>
              <td className="px-4 py-3 text-sm">
                <span className="rounded-md bg-stone-100 px-2 py-1 text-xs text-stone-700 ring-1 ring-stone-200">
                  임시저장
                </span>
              </td>
            </tr>

            <tr className="border-t border-stone-200">
              <td className="px-4 py-3 text-sm">2</td>
              <td className="px-4 py-3 text-sm">김철수</td>
              <td className="px-4 py-3 text-sm">사원</td>
              <td className="px-4 py-3 text-sm">
                <span className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-700 ring-1 ring-amber-200">
                  결재대기
                </span>
              </td>
            </tr>

            <tr className="border-t border-stone-200">
              <td className="px-4 py-3 text-sm">3</td>
              <td className="px-4 py-3 text-sm">장미라</td>
              <td className="px-4 py-3 text-sm">과장</td>
              <td className="px-4 py-3 text-sm">
                <span className="rounded-md bg-blue-50 px-2 py-1 text-xs text-blue-700 ring-1 ring-blue-200">
                  결재중
                </span>
              </td>
            </tr>

            <tr className="border-t border-stone-200">
              <td className="px-4 py-3 text-sm">4</td>
              <td className="px-4 py-3 text-sm">서동욱</td>
              <td className="px-4 py-3 text-sm">부장</td>
              <td className="px-4 py-3 text-sm">
                <span className="rounded-md bg-rose-50 px-2 py-1 text-xs text-rose-700 ring-1 ring-rose-200">
                  반려
                </span>
              </td>
            </tr>

            <tr className="border-t border-stone-200">
              <td className="px-4 py-3 text-sm">5</td>
              <td className="px-4 py-3 text-sm">김철수</td>
              <td className="px-4 py-3 text-sm">사원</td>
              <td className="px-4 py-3 text-sm">
                <span className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-700 ring-1 ring-amber-200">
                  결재대기
                </span>
              </td>
            </tr>

            <tr className="border-t border-stone-200">
              <td className="px-4 py-3 text-sm">6</td>
              <td className="px-4 py-3 text-sm">한소영</td>
              <td className="px-4 py-3 text-sm">과장</td>
              <td className="px-4 py-3 text-sm">
                <span className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-700 ring-1 ring-amber-200">
                  결재대기
                </span>
              </td>
            </tr>

            <tr className="border-t border-stone-200">
              <td className="px-4 py-3 text-sm">7</td>
              <td className="px-4 py-3 text-sm">서동욱</td>
              <td className="px-4 py-3 text-sm">부장</td>
              <td className="px-4 py-3 text-sm">
                <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs text-emerald-700 ring-1 ring-emerald-200">
                  결재완료
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
