import Link from "next/link";
import Image from "next/image";
import { lessons } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 헤더 */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            에이지 크래프트
            <span className="text-indigo-600"> AgeCraft</span>
          </h1>
          <p className="mt-2 text-gray-600">
            정희원 교수의 저속노화 지식을 실천으로
          </p>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            학습 커리큘럼
          </h2>
          <p className="text-gray-600">
            저속노화의 핵심 지식을 단계별로 학습하세요
          </p>
        </div>

        {/* 레슨 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.id}`}
              className="group"
            >
              <article className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                {/* 썸네일 */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-200">
                  <Image
                    src={lesson.thumbnailUrl}
                    alt={lesson.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* 카드 내용 */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {lesson.summary}
                  </p>

                  {/* 하단 정보 */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-indigo-600 font-medium">
                      학습하기 →
                    </span>
                    <span className="text-xs text-gray-500">
                      퀘스트 {lesson.quests.length}개
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* 통계 섹션 */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-indigo-600">
                {lessons.length}
              </p>
              <p className="text-gray-600 mt-2">총 레슨 수</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-indigo-600">
                {lessons.reduce((acc, lesson) => acc + lesson.quests.length, 0)}
              </p>
              <p className="text-gray-600 mt-2">실천 퀘스트</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-indigo-600">
                {lessons.reduce((acc, lesson) => acc + lesson.content.length, 0)}
              </p>
              <p className="text-gray-600 mt-2">학습 카드</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
