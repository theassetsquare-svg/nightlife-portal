import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { getVenuesByCategory } from '@/data/venues';
import type { Venue } from '@/types';

export const metadata: Metadata = {
  title: '요정 | NEON - 전통 요정 정보',
  description:
    '대한민국 전통 요정 정보. 일산명월관요정, 일산요정 등 격조 높은 요정 리스트와 상세 정보를 확인하세요. 한정식, 국악 연주, 프라이빗 룸, 비즈니스 접대.',
};

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Card href={`/yojeong/${venue.region}/${venue.slug}`}>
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

export default function YojeongPage() {
  const yojeongs = getVenuesByCategory('yojeong');

  return (
    <div className="bg-neutral-950">
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/30 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <p className="mb-2 text-sm font-medium tracking-wider text-emerald-400">YOJEONG</p>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">요정</h1>
          <p className="mt-4 max-w-2xl text-neutral-400">
            한국 전통 요정 문화의 격조 높은 공간을 만나보세요
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-neutral-800/50 bg-neutral-900/30 p-6">
          <p className="text-sm leading-relaxed text-neutral-500">
            요정은 한국 전통 문화를 현대적으로 계승하는 격조 높은 공간입니다.
            한정식 코스 요리, 국악 연주, 프라이빗 룸 등을 갖추고 비즈니스 접대와 VIP 모임에
            최적화된 서비스를 제공합니다. 일산명월관요정을 비롯한 전국 각지의 요정 정보를 확인하세요.
            일산요정 문화는 전통과 현대가 어우러진 독특한 매력으로 많은 분들에게 사랑받고 있습니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white">전체 요정 ({yojeongs.length})</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {yojeongs.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
        </div>
        {yojeongs.length === 0 && (
          <p className="py-20 text-center text-neutral-600">등록된 요정이 없습니다.</p>
        )}
      </section>
    </div>
  );
}
