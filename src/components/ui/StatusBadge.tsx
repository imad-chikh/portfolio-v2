import type { Project } from '@/lib/types';
import { cn } from '@/lib/cn';
import styles from './StatusBadge.module.css';

const LABELS: Record<NonNullable<Project['status']>, string> = {
  'in-progress': 'In progress',
};

/** "Work in progress" pill with a road-barrier stripe. Renders nothing without a status. */
export function StatusBadge({ status, className }: { status?: Project['status']; className?: string }) {
  if (!status) return null;
  return (
    <span className={cn(styles.badge, className)}>
      <span className={styles.barrier} aria-hidden />
      {LABELS[status]}
    </span>
  );
}
