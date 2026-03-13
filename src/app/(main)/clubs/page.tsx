import type { Metadata } from 'next';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { getVenuesByCategory } from '@/data/venues';
import type { Venue } from '@/types';

export const metadata: Metadata = {
  title: '클럽 | NEON - 전국 인기 클럽 정보',
  description:
    '대한민국 전국 인기 클럽 정보를 한눈에. 강남, 홍대, 이태원, 해운대 등 지역별 클럽 리스트와 상세 정보를 확인하세요.',
};

function VenueCard({ venue, href }: { venue: Venue; href: string }) {
  return (
    <Card href={href}>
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
      <p className="text-sm leading-relaxed text-neutral-500 line-clamp-2">{venue.shortDescription}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {venue.tags.slice(0, 3).map((tag) => (
          <Badge key={tag}>#{tag}</Badge>
        ))}
      </div>
    </Card>
  );
}

export default function ClubsPage() {
  const clubs = getVenuesByCategory('club');

  return (
    <div className="bg-neutral-950">
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/30 to-neutral-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <p className="mb-2 text-sm font-medium tracking-wider text-violet-400">CLUB</p>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">클럽</h1>
          <p className="mt-4 max-w-2xl text-neutral-400">
            EDM, 힙합, 테크노, 하우스 등 다양한 장르의 클럽을 만나보세요
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-neutral-800/50 bg-neutral-900/30 p-6">
          <p className="text-sm leading-relaxed text-neutral-500">
            대한민국 클럽 문화는 서울 홍대, 강남, 이태원을 중심으로 다양한 장르와 스타일의
            공간이 성장해 왔습니다. 최신 사운드 시스템과 조명, 국내외 유명 DJ 라인업까지
            각 클럽만의 개성과 분위기를 비교하고 나에게 맞는 곳을 찾아보세요.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white">전체 클럽 ({clubs.length})</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map((venue) => (
            <VenueCard key={venue.id} venue={venue} href={`/clubs/${venue.region}/${venue.slug}`} />
          ))}
        </div>
        {clubs.length === 0 && (
          <p className="py-20 text-center text-neutral-600">등록된 클럽이 없습니다.</p>
        )}
      </section>
    </div>
  );
}
