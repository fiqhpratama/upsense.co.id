'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPostItem } from '@/data/blog-posts';

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase();

export function MiniCard({ post }: { post: BlogPostItem }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E9F2] bg-white shadow-[0_10px_26px_#0A1E4312] transition-colors hover:border-[#0A1E43]/30"
    >
      <div className="relative h-[184px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-[18px]">
        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#56637A]">{formatDate(post.post_date)}</span>
          <h3 className="line-clamp-3 font-[family-name:var(--font-display)] text-[15.5px] font-bold leading-[1.3] tracking-tight text-[#0C1425]">
            {post.title}
          </h3>
          <p className="line-clamp-3 text-xs leading-[1.6] text-[#56637A]">{post.description}</p>
        </div>
        <div className="flex items-center justify-between pt-1.5">
          <span className="text-[11.5px] font-semibold text-[#0C1425]">{post.post_by}</span>
          <ArrowRight className="h-[15px] w-[15px] text-[#F97316] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
