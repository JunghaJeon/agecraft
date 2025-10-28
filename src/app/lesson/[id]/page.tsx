"use client";

import { useParams, useRouter } from "next/navigation";
import { getLessonById } from "@/lib/mock-data";
import { useState } from "react";

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;

  const lesson = getLessonById(lessonId);

  // 퀘스트 완료 상태 관리
  const [completedQuests, setCompletedQuests] = useState<Set<number>>(
    new Set()
  );

  // 레슨을 찾을 수 없는 경우
  if (!lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            레슨을 찾을 수 없습니다
          </h1>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            홈으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  // 퀘스트 완료/미완료 토글
  const toggleQuest = (index: number) => {
    const newCompleted = new Set(completedQuests);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedQuests(newCompleted);
  };

  // 완료율 계산
  const completionRate = Math.round(
    (completedQuests.size / lesson.quests.length) * 100
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 헤더 */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => router.push("/")}
            className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-2 mb-2"
          >
            ← 목록으로
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
          <p className="mt-1 text-gray-600">{lesson.summary}</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 학습 카드 섹션 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-indigo-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-900">핵심 학습 내용</h2>
          </div>

          <div className="space-y-4">
            {lesson.content.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-indigo-600 font-bold text-lg">
                      {index + 1}
                    </span>
                  </div>
                  <p className="text-gray-800 leading-relaxed flex-1 pt-2">
                    {card}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 실천 퀘스트 섹션 */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-green-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-900">실천 퀘스트</h2>
          </div>

          {/* 진행률 표시 */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-700 font-medium">완료율</span>
              <span className="text-2xl font-bold text-green-600">
                {completionRate}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-500 to-green-600 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {completedQuests.size} / {lesson.quests.length} 퀘스트 완료
            </p>
          </div>

          {/* 퀘스트 체크리스트 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-3">
              {lesson.quests.map((quest, index) => (
                <label
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors border-2 border-transparent hover:border-green-200"
                >
                  <input
                    type="checkbox"
                    checked={completedQuests.has(index)}
                    onChange={() => toggleQuest(index)}
                    className="mt-1 w-5 h-5 text-green-600 rounded focus:ring-green-500 focus:ring-2 cursor-pointer"
                  />
                  <span
                    className={`flex-1 ${
                      completedQuests.has(index)
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {quest}
                  </span>
                  {completedQuests.has(index) && (
                    <span className="text-green-600 font-bold">✓</span>
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* 완료 축하 메시지 */}
          {completionRate === 100 && (
            <div className="mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg shadow-lg p-6 text-center animate-bounce">
              <p className="text-2xl font-bold mb-2">축하합니다!</p>
              <p>모든 퀘스트를 완료했습니다. 오늘도 건강한 하루를 보내세요!</p>
            </div>
          )}
        </section>

        {/* 하단 버튼 */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => router.push("/")}
            className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors"
          >
            다른 레슨 보러가기
          </button>
        </div>
      </main>
    </div>
  );
}
