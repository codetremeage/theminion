import React from 'react'
import { cn } from '@/lib/utils'

/**
 * Simple skeleton placeholder for the organization chart while data is loading.
 * Uses Tailwind's animate-pulse to create a subtle loading effect.
 */
export const OrgSkeleton = ({ rows = 5 }: { rows?: number }) => {
  return (
    <div className={cn('space-y-4')}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-6 bg-muted rounded w-3/4 animate-pulse"
        />
      ))}
    </div>
  )
}
