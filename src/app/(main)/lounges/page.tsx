import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { getVenuesByCategory } from '@/data/venues';
import type { Venue } from '@/types';

export const metadata: Metadata = {
  title: '라운지 | NEON - 프리미엄 라운지 정보',
  description:
    '대한민국 프리미엄 라운지 정보. 강남, 청담, 압구정 등 지역별 라운지 리스트와 상세 정보를 확인하세요.',
};

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Card href={`/lounges/${venue.slug}`}>
      <div className="flex flex-wrap gap-2 mb-3">
        {venue.isPremium && <Badge variant="premium">PREMIUM</Badge>}
        {venue.isVerified && <Badge variant="verified">인증됨</Badge>}
      </div>
      <h3 className="text-lg font-bold text-white mb-1">{venue.nameKo}</h3>
      <div className="mb-2 flex items-center gap-3 text-sm text-neutral-400">
        <span>{venue.regionKo}</span>
        <span className="flex items-center gap-1">
          <span className="text-yellow-500">★</span> {venue.rating}
          <span className="text-neutral-600">({venue.reviewCount})</span>
        </span>
      </div>
      <p className="text-sm text-neutral-500 line-clamp-2">{venue.shortDescription}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {venue.tags.slice(0, 3).map((tag) => <Badge key={tag}>#{tag}</Badge>)}
      </div>
    </Card>
  );
}

export default function LoungesPage() {
  const lounges = getVenuesByCategory('lounge');

  return (
    <div className="bg-neutral-950">
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/30 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <p className="mb-2 text-sm font-medium tracking-wider text-amber-400">LOUNGE</p>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">라운지</h1>
          <p className="mt-4 max-w-2xl text-neutral-400">
            세련된 분위기와 프리미엄 칵테일을 즐길 수 있는 라운지를 소개합니다
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-neutral-800/50 bg-neutral-900/30 p-6">
          <p className="text-sm leading-relaxed text-neutral-500">
            라운지는 편안한 분위기 속에서 프리미엄 음료와 대화를 즐길 수 있는 공간입니다.
            강남, 청담, 압구정 등 서울 핵심 지역의 하이엔드 라운지부터 트렌디한 캐주얼 라운지까지,
            목적과 취향에 맞는 라운지를 찾아보세요.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white">전체 라운지 ({lounges.length})</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lounges.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
        </div>
        {lounges.length === 0 && (
          <p className="py-20 text-center text-neutral-600">등록된 라운지가 없습니다.</p>
        )}
      </section>
    </div>
  );
}
