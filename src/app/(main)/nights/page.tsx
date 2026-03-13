import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { getVenuesByCategory } from '@/data/venues';
import type { Venue } from '@/types';

export const metadata: Metadata = {
  title: '나이트 | NEON - 전국 나이트클럽 정보',
  description:
    '대한민국 전국 나이트클럽 정보. 사교댄스, 라이브 밴드와 함께하는 나이트 문화를 즐겨보세요. 강남, 청담, 부산, 대전 등 지역별 나이트 리스트.',
};

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Card href={`/nights/${venue.slug}`}>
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

export default function NightsPage() {
  const nights = getVenuesByCategory('night');

  return (
    <div className="bg-neutral-950">
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/30 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <p className="mb-2 text-sm font-medium tracking-wider text-blue-400">NIGHT</p>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">나이트</h1>
          <p className="mt-4 max-w-2xl text-neutral-400">
            라이브 밴드와 사교댄스가 어우러지는 전통 나이트클럽을 만나보세요
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-neutral-800/50 bg-neutral-900/30 p-6">
          <p className="text-sm leading-relaxed text-neutral-500">
            나이트클럽은 라이브 밴드 공연과 사교댄스를 즐길 수 있는 전통적인 밤 문화 공간입니다.
            강남, 신림 등 서울 지역부터 부산, 대전 등 전국 각지의 나이트 특성과
            분위기를 비교하고 방문 전 유용한 정보를 확인하세요.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white">전체 나이트 ({nights.length})</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nights.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
        </div>
        {nights.length === 0 && (
          <p className="py-20 text-center text-neutral-600">등록된 나이트가 없습니다.</p>
        )}
      </section>
    </div>
  );
}
