import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "가격 가이드 - NEON 나이트라이프",
  description: "나이트라이프 업종별 일반적인 가격대 안내. 클럽, 나이트, 라운지, 호빠 이용 비용 가이드.",
};

const priceCategories = [
  {
    name: "클럽",
    icon: "🎵",
    items: [
      { label: "입장료 (일반)", range: "10,000원 ~ 30,000원", note: "요일, 시간, 이벤트에 따라 변동" },
      { label: "입장료 (게스트/사전예약)", range: "무료 ~ 20,000원", note: "SNS 게스트 등록 시 할인 가능" },
      { label: "테이블 (일반석)", range: "200,000원 ~ 500,000원", note: "음료 포함 여부 확인 필요" },
      { label: "테이블 (VIP)", range: "500,000원 ~ 2,000,000원+", note: "위치, 인원에 따라 상이" },
      { label: "음료 (일반)", range: "8,000원 ~ 15,000원", note: "맥주, 하이볼 기준" },
    ],
  },
  {
    name: "나이트",
    icon: "🌙",
    items: [
      { label: "입장료", range: "30,000원 ~ 80,000원", note: "음료 포함인 경우가 많음" },
      { label: "테이블 (기본)", range: "300,000원 ~ 800,000원", note: "인원, 위치에 따라 상이" },
      { label: "테이블 (프리미엄)", range: "800,000원 ~ 3,000,000원+", note: "풀서비스 포함 여부 확인" },
      { label: "주류 (양주 1병)", range: "150,000원 ~ 500,000원+", note: "브랜드에 따라 큰 차이" },
    ],
  },
  {
    name: "라운지",
    icon: "🍸",
    items: [
      { label: "입장료", range: "대부분 무료", note: "미니멈 차지 있는 경우 있음" },
      { label: "칵테일", range: "15,000원 ~ 30,000원", note: "시그니처 칵테일 기준" },
      { label: "와인 (글라스)", range: "12,000원 ~ 25,000원", note: "하우스 와인 기준" },
      { label: "프라이빗 룸", range: "100,000원 ~ 500,000원", note: "시간당 또는 미니멈 차지" },
    ],
  },
  {
    name: "호빠",
    icon: "✨",
    items: [
      { label: "기본 이용", range: "100,000원 ~ 300,000원", note: "시간, 인원에 따라 상이" },
      { label: "음료 포함", range: "150,000원 ~ 500,000원", note: "기본 세트 기준" },
      { label: "프리미엄 서비스", range: "500,000원 ~", note: "매장별 상이" },
    ],
  },
  {
    name: "요정",
    icon: "🏮",
    items: [
      { label: "기본 코스", range: "200,000원 ~ 500,000원", note: "한식 코스 포함 기준" },
      { label: "프리미엄 코스", range: "500,000원 ~ 1,000,000원+", note: "전통 공연 포함" },
      { label: "주류", range: "별도", note: "한국 전통주부터 양주까지" },
    ],
  },
];

const tips = [
  {
    title: "사전 예약 활용하기",
    description: "대부분의 클럽과 라운지는 사전 예약 시 입장료 할인이나 무료 입장 혜택이 있습니다.",
  },
  {
    title: "게스트 리스트 확인",
    description: "SNS나 공식 채널을 통해 게스트 등록을 하면 입장료를 절약할 수 있습니다.",
  },
  {
    title: "평일 이용하기",
    description: "평일에는 주말 대비 저렴한 가격으로 이용할 수 있는 곳이 많습니다.",
  },
  {
    title: "가격은 변동됩니다",
    description: "표시된 가격은 일반적인 범위이며, 실제 가격은 업소, 시기, 이벤트에 따라 달라질 수 있습니다.",
  },
];

export default function PricePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">
            가격 <span className="text-violet-400">가이드</span>
          </h1>
          <p className="text-lg text-neutral-400">
            업종별 일반적인 가격대를 안내합니다
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            아래 가격은 일반적인 참고 범위이며, 특정 업소의 가격이 아닙니다.
          </p>
        </div>

        <div className="space-y-8">
          {priceCategories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6"
            >
              <h2 className="mb-5 flex items-center gap-3 text-xl font-bold">
                <span className="text-2xl">{category.icon}</span>
                {category.name}
              </h2>
              <div className="space-y-3">
                {category.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 rounded-xl bg-neutral-950 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <span className="font-medium">{item.label}</span>
                      <p className="text-xs text-neutral-500">{item.note}</p>
                    </div>
                    <span className="text-sm font-semibold text-violet-400">
                      {item.range}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-8">
          <h2 className="mb-6 text-xl font-bold text-violet-400">알아두면 좋은 팁</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {tips.map((tip) => (
              <div key={tip.title} className="rounded-xl bg-neutral-900/50 p-4">
                <h3 className="mb-1 font-medium">{tip.title}</h3>
                <p className="text-sm text-neutral-400">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-6 text-center">
          <p className="text-sm text-neutral-400">
            이 페이지는 일반적인 가격 정보를 안내하는 교육 콘텐츠입니다.
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            정확한 가격은 각 업소에 직접 문의하시기 바랍니다. 마지막 업데이트: 2026년 3월
          </p>
        </div>
      </div>
    </div>
  );
}
