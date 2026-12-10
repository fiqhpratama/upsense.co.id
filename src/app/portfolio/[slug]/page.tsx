import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPortfolios, getPortfolio, getPortfolioSlugs } from '@/lib/portfolio-content';
import PortfolioDetail from '../portfolio-detail';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPortfolioSlugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const portfolio = getPortfolio((await params).slug);
  if (!portfolio) return {};
  const description = portfolio.overview.join(' ').slice(0, 160);
  return {
    title: portfolio.title,
    description,
    alternates: { canonical: `https://upsense.co.id/portfolio/${portfolio.slug}/` },
    openGraph: { title: portfolio.title, description, type: 'article' },
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const portfolio = getPortfolio((await params).slug);
  if (!portfolio) notFound();
  return <PortfolioDetail portfolio={portfolio} projects={getAllPortfolios()} />;
}
