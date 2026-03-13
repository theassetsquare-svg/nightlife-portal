import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { getVenuesByCategory } from '@/data/venues';
import type { Venue } from '@/types';

export const metadata: Metadata = {
  title: '호빠 | NEON - 호스트바 · 호빠 정보',
  description:
    '대한민국 호빠(호스트바) 정보. 강남, 홍대, 이태원 등 지역별 호빠 리스트와 상세 정보를 확인하세요.',
};

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Card href={`/hoppa/${venue.slug}`}>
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

export default function HoppaPage() {
  const hoppas = getVenuesByCategory('hoppa');

  return (
    <div className="bg-neutral-950">
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-950/30 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <p className="mb-2 text-sm font-medium tracking-wider text-pink-400">HOPPA</p>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">호빠</h1>
          <p className="mt-4 max-w-2xl text-neutral-400">
            다양한 엔터테인먼트와 서비스를 제공하는 호빠(호스트바)를 소개합니다
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-neutral-800/50 bg-neutral-900/30 p-6">
          <p className="text-sm leading-relaxed text-neutral-500">
            호빠(호스트바)는 한국에서 유흥주점 영업허가를 받은 합법 업종으로,
            다양한 엔터테인먼트와 함께 즐거운 시간을 보낼 수 있는 공간입니다.
            강남, 홍대, 이태원 등 서울 주요 지역의 세련된 호빠 정보를 확인하세요.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white">전체 호빠 ({hoppas.length})</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hoppas.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
        </div>
        {hoppas.length === 0 && (
          <p className="py-20 text-center text-neutral-600">등록된 호빠가 없습니다.</p>
        )}
      </section>
    </div>
  );
}
