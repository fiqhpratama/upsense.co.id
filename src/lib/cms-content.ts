import type { CaseStudyData } from '@/app/post/_components/CaseStudyTemplate';
import { cmsAsset, cmsGet } from '@/lib/cms-client';

type ApiCaseStudy = {
  slug: string; title: string; category: string; summary: string; hero_image: string;
  published_at: string; problem?: string; solution?: string; outcomes?: string[]; tech_stack?: string[];
};

function caseStudy(item: ApiCaseStudy): CaseStudyData {
  return {
    slug: item.slug, title: item.title, category: item.category, summary: item.summary, heroImage: cmsAsset(item.hero_image), publishedDate: item.published_at,
    problem: item.problem ?? item.summary, solution: item.solution ?? item.summary,
    outcomes: item.outcomes ?? [], techStack: item.tech_stack ?? [],
  };
}

export async function getCmsCaseStudies() {
  const data = await cmsGet<ApiCaseStudy[]>('/api/case-studies');
  return data?.map(caseStudy) ?? null;
}

export async function getCmsCaseStudy(slug: string) {
  const data = await cmsGet<ApiCaseStudy>(`/api/case-studies/${slug}`);
  return data ? caseStudy(data) : null;
}
