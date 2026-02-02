import { ArrowRight, Star } from 'lucide-react';

interface AgentCardProps {
  title: string;
  description: string;
  variant: 'purple' | 'blue';
  onClick?: () => void;
}

export function AgentCard({ title, description, variant, onClick }: AgentCardProps) {
  const bgColor = variant === 'purple' ? 'bg-[rgba(99,102,242,0.08)]' : 'bg-[rgba(99,102,242,0.08)]';
  const starBg = variant === 'purple' ? 'bg-[#dcdcf8]' : 'bg-[#dcdcf8]';
  const barBg = variant === 'purple' ? 'bg-[#bcbef6]' : 'bg-[#bcbef6]';

  return (
    <div className="group w-full rounded-xl border border-[rgba(0,0,0,0.12)] p-4 transition-all hover:border-[rgba(99,102,242,0.3)] hover:shadow-md">
      {/* Illustration */}
      <div className={`relative mb-4 h-[102px] w-full overflow-hidden rounded-xl ${bgColor}`}>
        {/* Decorative paper stack - left */}
        <div className="absolute left-[15%] top-[15%] h-[87px] w-[79px] -rotate-[8deg]">
          <svg className="h-full w-full" fill="none" viewBox="0 0 79 87">
            <rect width="79" height="87" fill="url(#grad1)" rx="4" />
            <defs>
              <linearGradient id="grad1" x1="39.5" x2="39.5" y1="0" y2="87" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="#F3F3F3" />
              </linearGradient>
            </defs>
          </svg>
          {/* Text lines on left paper */}
          <div className="absolute left-[19%] top-[31%] space-y-2">
            <div className={`h-1 w-[26px] rounded-full ${starBg}`} />
            <div className={`h-1 w-[41px] rounded-full ${barBg}`} />
          </div>
          <div className="absolute left-[20%] top-[52%] space-y-2">
            <div className={`h-1 w-[26px] rounded-full ${starBg}`} />
            <div className={`h-1 w-[41px] rounded-full ${barBg}`} />
          </div>
          <div className="absolute left-[21%] top-[74%] space-y-2">
            <div className={`h-1 w-[26px] rounded-full ${starBg}`} />
            <div className={`h-1 w-[41px] rounded-full ${barBg}`} />
          </div>
        </div>

        {/* Decorative paper stack - right */}
        <div className="absolute right-[18%] top-[15%] h-[87px] w-[79px] rotate-[8deg]">
          <svg className="h-full w-full" fill="none" viewBox="0 0 79 87">
            <rect width="79" height="87" fill="url(#grad2)" rx="4" />
            <defs>
              <linearGradient id="grad2" x1="39.5" x2="39.5" y1="0" y2="87" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="#F3F3F3" />
              </linearGradient>
            </defs>
          </svg>
          {/* Text lines on right paper */}
          <div className="absolute left-[55%] top-[28%] space-y-2">
            <div className="h-1 w-[26px] rounded-full bg-black/20" />
            <div className="h-1 w-[41px] rounded-full bg-black/30" />
          </div>
          <div className="absolute left-[54%] top-[49%] space-y-2">
            <div className="h-1 w-[26px] rounded-full bg-black/20" />
            <div className="h-1 w-[41px] rounded-full bg-black/30" />
          </div>
          <div className="absolute left-[53%] top-[71%] space-y-2">
            <div className="h-1 w-[26px] rounded-full bg-black/20" />
            <div className="h-1 w-[41px] rounded-full bg-black/30" />
          </div>
        </div>

        {/* Star badges */}
        {variant === 'purple' && (
          <>
            <div className="absolute left-[32%] top-[68%] rounded-full bg-white px-3 py-1.5 shadow-sm">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#6366F2] text-[#6366F2]" />
                <div className="flex flex-col gap-1">
                  <div className={`h-1.5 w-[44px] rounded-full ${starBg}`} />
                  <div className={`h-1.5 w-full rounded-full ${barBg}`} />
                </div>
              </div>
            </div>
          </>
        )}
        {variant === 'blue' && (
          <>
            <div className="absolute left-[20%] top-[68%] rounded-full bg-white px-3 py-1.5 shadow-sm">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#6366F2] text-[#6366F2]" />
                <div className="flex flex-col gap-1">
                  <div className={`h-1.5 w-[44px] rounded-full ${starBg}`} />
                  <div className={`h-1.5 w-full rounded-full ${barBg}`} />
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="mb-4">
        <h3 className="mb-1 text-base font-medium text-black">{title}</h3>
        <p className="text-sm text-[#818181]">{description}</p>
      </div>

      {/* Action */}
      <button
        onClick={onClick}
        className="flex items-center gap-2 text-[#6366f2] transition-colors hover:text-[#5558d9] group-hover:gap-3"
      >
        <span className="text-sm">Use agent</span>
        <ArrowRight size={20} className="transition-transform" />
      </button>
    </div>
  );
}
