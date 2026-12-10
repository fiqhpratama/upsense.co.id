import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import styles from './home.module.css';

export default function ServiceLink({ href, title }: { href: string; title: string }) {
  return (
    <Button asChild variant="outline" className={`${styles.outlineAction} relative h-11 w-[155px] gap-2.5 rounded-[8px] text-[13px] font-semibold`}>
      <Link href={href}>
        Pelajari Layanan<span className="sr-only"> {title}</span>
        <ArrowUpRight className="size-[15px]" aria-hidden="true" />
      </Link>
    </Button>
  );
}
