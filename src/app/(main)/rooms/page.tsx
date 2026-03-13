import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { getVenuesByCategory } from '@/data/venues';
import type { Venue } from '@/types';

export const metadata: Metadata = {
  title: '룸 | NEON - 전국 프리미엄 룸 정보',
  description:
    '대한민국 전국 프리미엄 룸 정보. 일산룸, 강남룸 등 지역별 룸 시설 리스트와 상세 정보를 확인하세요. 프라이빗 공간, VIP 서비스, 비즈니스 모임에 적합한 룸.',
};

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Card href={`/rooms/${venue.region}/${venue.slug}`}>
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

export default function RoomsPage() {
  const rooms = getVenuesByCategory('room');

  return (
    <div className="bg-neutral-950">
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-950/30 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <p className="mb-2 text-sm font-medium tracking-wider text-rose-400">ROOM</p>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">룸</h1>
          <p className="mt-4 max-w-2xl text-neutral-400">
            프라이빗한 공간에서 특별한 시간을 보낼 수 있는 룸을 소개합니다
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-neutral-800/50 bg-neutral-900/30 p-6">
          <p className="text-sm leading-relaxed text-neutral-500">
            룸은 소규모 모임, 비즈니스 회식, 생일 파티 등 다양한 목적으로 이용할 수 있는
            프라이빗 공간입니다. 일산룸을 비롯해 강남, 홍대 등 전국 주요 지역의 프리미엄 룸 시설을
            한눈에 비교하고, 분위기와 서비스를 미리 확인해 보세요. 최신 음향 시스템과
            세련된 인테리어를 갖춘 다양한 룸 정보를 제공합니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white">전체 룸 ({rooms.length})</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
        </div>
        {rooms.length === 0 && (
          <p className="py-20 text-center text-neutral-600">등록된 룸이 없습니다.</p>
        )}
      </section>
    </div>
  );
}
