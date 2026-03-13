import type { Metadata } from "next";
import { venues } from "@/data/venues";

export const metadata: Metadata = {
  title: "업소 비교 - NEON 나이트라이프",
  description: "나이트라이프 업소를 나란히 비교해보세요. 분위기, 평점, 특징을 한눈에 비교합니다.",
};

const compareVenues = venues.slice(0, 3);

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">
            업소 <span className="text-violet-400">비교</span>
          </h1>
          <p className="text-lg text-neutral-400">
            최대 3개 업소를 나란히 비교해보세요
          </p>
        </div>

        {/* Selection Area */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          {[0, 1, 2].map((slot) => (
            <div
              key={slot}
              className="flex h-24 items-center justify-center rounded-2xl border-2 border-dashed border-neutral-700 bg-neutral-900/50 transition hover:border-violet-500/50"
            >
              {compareVenues[slot] ? (
                <div className="text-center">
                  <p className="font-semibold">{compareVenues[slot].nameKo}</p>
                  <p className="text-xs text-neutral-500">{compareVenues[slot].regionKo}</p>
                </div>
              ) : (
                <span className="text-sm text-neutral-500">+ 업소 선택</span>
              )}
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="overflow-hidden rounded-2xl border border-neutral-800">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900">
                <th className="p-4 text-left text-sm font-medium text-neutral-400">항목</th>
                {compareVenues.map((venue) => (
                  <th key={venue.id} className="p-4 text-center text-sm font-semibold">
                    {venue.nameKo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: "카테고리", key: "category", format: (v: string) => v === "club" ? "클럽" : v === "night" ? "나이트" : v === "lounge" ? "라운지" : v },
                { label: "지역", key: "regionKo" },
                { label: "평점", key: "rating", format: (v: number) => `★ ${v}` },
                { label: "리뷰 수", key: "reviewCount", format: (v: number) => `${v}개` },
                { label: "영업시간", key: "openHours" },
                { label: "연령대", key: "ageGroup" },
                { label: "드레스코드", key: "dressCode" },
                { label: "주차", key: "parking" },
                { label: "최근역", key: "nearbyStation" },
                { label: "추천 시간", key: "bestTime" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-neutral-800/50 transition hover:bg-neutral-900/50">
                  <td className="p-4 text-sm font-medium text-neutral-400">{row.label}</td>
                  {compareVenues.map((venue) => {
                    const value = venue[row.key as keyof typeof venue];
                    const formatted = row.format ? row.format(value as never) : String(value);
                    return (
                      <td key={venue.id} className="p-4 text-center text-sm">
                        {formatted}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="border-b border-neutral-800/50 transition hover:bg-neutral-900/50">
                <td className="p-4 text-sm font-medium text-neutral-400">특징</td>
                {compareVenues.map((venue) => (
                  <td key={venue.id} className="p-4 text-center">
                    <div className="flex flex-wrap justify-center gap-1">
                      {venue.features.map((f) => (
                        <span key={f} className="rounded-full bg-violet-500/10 px-2 py-0.5 text-xs text-violet-400">
                          {f}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="transition hover:bg-neutral-900/50">
                <td className="p-4 text-sm font-medium text-neutral-400">분위기</td>
                {compareVenues.map((venue) => (
                  <td key={venue.id} className="p-4 text-center">
                    <div className="flex flex-wrap justify-center gap-1">
                      {venue.atmosphere.map((a) => (
                        <span key={a} className="rounded-full bg-neutral-800 px-2 py-0.5 text-xs text-neutral-300">
                          {a}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-6 text-center">
          <p className="text-sm text-neutral-400">
            비교할 업소를 선택하면 상세한 비교 결과를 확인할 수 있습니다.
          </p>
          <p className="mt-2 text-xs text-neutral-500">
            현재 샘플 데이터가 표시되고 있습니다. 업소를 직접 선택하는 기능이 곧 추가됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}
