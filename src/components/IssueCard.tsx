import { useState } from 'react';
import { AlertCircle, CheckCircle, AlertTriangle, ExternalLink, FileText, Presentation } from 'lucide-react';

interface IssueCardProps {
  severity: 'CRITICAL' | 'WARNING' | 'SUCCESS';
  title: string;
  description: string;
  hover_summary?: string;
  source_details?: {
    file_name?: string;
    sheet_name?: string;
    cell_reference?: string;
  };
  slide_reference?: {
    slide_number?: number;
    slide_title?: string;
  };
  deck_value?: string;
  source_value?: string;
  variance?: string;
  recommended_action?: string;
}

export function IssueCard({
  severity,
  title,
  description,
  hover_summary,
  source_details,
  slide_reference,
  deck_value,
  source_value,
  variance,
  recommended_action,
}: IssueCardProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  // Map severity to type for backwards compatibility
  const type = severity.toLowerCase() as 'critical' | 'warning' | 'success';

  const config = {
    critical: {
      icon: AlertCircle,
      bgColor: 'bg-[#fef2f2]',
      borderColor: 'border-[#ef4444]',
      iconColor: 'text-[#ef4444]',
      titleColor: 'text-[#ef4444]',
      badge: 'bg-[#ef4444] text-white',
    },
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-[#fef3c7]',
      borderColor: 'border-[#f59e0b]',
      iconColor: 'text-[#f59e0b]',
      titleColor: 'text-[#f59e0b]',
      badge: 'bg-[#f59e0b] text-white',
    },
    success: {
      icon: CheckCircle,
      bgColor: 'bg-[#f0fdf4]',
      borderColor: 'border-[#22c55e]',
      iconColor: 'text-[#22c55e]',
      titleColor: 'text-[#22c55e]',
      badge: 'bg-[#22c55e] text-white',
    },
  };

  const { icon: Icon, bgColor, borderColor, iconColor, titleColor, badge } = config[type];

  // Build source link text
  const sourceLink = source_details
    ? `${source_details.file_name || ''}${source_details.sheet_name ? ' → ' + source_details.sheet_name : ''}${source_details.cell_reference ? ' → ' + source_details.cell_reference : ''}`
    : null;

  return (
    <div
      className={`relative rounded-lg border ${borderColor} ${bgColor} p-4 transition-all hover:shadow-md`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Hover Tooltip */}
      {hover_summary && showTooltip && (
        <div className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-lg border border-[#e5e5e5] bg-white px-3 py-2 shadow-lg">
          <div className="relative">
            <p className="max-w-xs text-xs text-[#404040]">{hover_summary}</p>
            {/* Arrow */}
            <div className="absolute -bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-[#e5e5e5] bg-white" />
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-3 flex items-start gap-3">
        <Icon size={20} className={`mt-0.5 shrink-0 ${iconColor}`} />
        <div className="flex-1">
          <h4 className={`mb-1 text-sm font-semibold ${titleColor}`}>{title}</h4>
          <p className="text-sm text-[#404040]">{description}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${badge}`}>
          {severity}
        </span>
      </div>

      {/* Values Grid */}
      {(deck_value || source_value || variance) && (
        <div className="mb-3 grid grid-cols-3 gap-2 rounded-lg bg-white/60 p-3">
          {deck_value && (
            <div>
              <p className="mb-0.5 text-xs font-medium text-[#737373]">Deck Value</p>
              <p className="text-xs font-semibold text-[#404040]">{deck_value}</p>
            </div>
          )}
          
          {source_value && (
            <div>
              <p className="mb-0.5 text-xs font-medium text-[#737373]">Source Value</p>
              <p className="text-xs font-semibold text-[#404040]">{source_value}</p>
            </div>
          )}
          
          {variance && (
            <div>
              <p className="mb-0.5 text-xs font-medium text-[#737373]">Variance</p>
              <p className={`text-xs font-semibold ${iconColor}`}>{variance}</p>
            </div>
          )}
        </div>
      )}

      {/* Reference Links */}
      {(sourceLink || slide_reference) && (
        <div className="mb-3 flex flex-wrap gap-2">
          {/* Source Link */}
          {sourceLink && (
            <button
              onClick={() => {
                console.log('Navigate to source:', source_details);
                // In production, this would open the source file at the specific location
              }}
              className="flex items-center gap-1.5 rounded-md border border-[#e5e5e5] bg-white px-2.5 py-1.5 text-xs text-[#6366f2] transition-colors hover:bg-[#f9fafb]"
            >
              <FileText size={12} />
              {sourceLink}
              <ExternalLink size={10} />
            </button>
          )}

          {/* Slide Preview Link */}
          {slide_reference && slide_reference.slide_number && (
            <button
              onClick={() => {
                console.log('Navigate to slide:', slide_reference);
                // In production, this would open the slide preview
              }}
              className="flex items-center gap-1.5 rounded-md border border-[#e5e5e5] bg-white px-2.5 py-1.5 text-xs text-[#6366f2] transition-colors hover:bg-[#f9fafb]"
            >
              <Presentation size={12} />
              Slide {slide_reference.slide_number}
              {slide_reference.slide_title && ` - ${slide_reference.slide_title}`}
              <ExternalLink size={10} />
            </button>
          )}
        </div>
      )}

      {/* CTA Button */}
      {recommended_action && (
        <div className="mt-3">
          <button
            onClick={() => {
              console.log('Execute action:', recommended_action);
              // In production, this would trigger the recommended action
            }}
            className={`w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${
              type === 'critical'
                ? 'bg-[#ef4444] hover:bg-[#dc2626]'
                : type === 'warning'
                ? 'bg-[#f59e0b] hover:bg-[#d97706]'
                : 'bg-[#22c55e] hover:bg-[#16a34a]'
            }`}
          >
            {recommended_action}
          </button>
        </div>
      )}
    </div>
  );
}
