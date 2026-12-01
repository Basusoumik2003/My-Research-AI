import { Skeleton } from '@mui/material';

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-[16px] border border-[#EAE7E1] bg-white p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <Skeleton variant="text" width="40%" height={18} />
            <Skeleton variant="text" width="22%" height={18} />
          </div>
          <Skeleton variant="text" width="82%" height={28} sx={{ mt: 1.5 }} />
          <Skeleton variant="text" width="100%" height={18} sx={{ mt: 1 }} />
          <Skeleton variant="text" width="88%" height={18} />
          <div className="mt-6 flex items-center justify-between border-t border-[#F0EDE7] pt-4">
            <Skeleton variant="text" width="35%" height={18} />
            <Skeleton variant="rounded" width={82} height={32} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DocumentListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-[#EAE7E1] bg-white divide-y divide-[#F0EDE7]">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex min-w-0 flex-1 items-center gap-3.5">
            <Skeleton variant="rounded" width={40} height={40} />
            <div className="min-w-0 flex-1">
              <Skeleton variant="text" width="58%" height={22} />
              <Skeleton variant="text" width="36%" height={16} />
            </div>
          </div>
          <Skeleton variant="text" width={110} height={20} />
          <Skeleton variant="rounded" width={96} height={32} />
        </div>
      ))}
    </div>
  );
}
