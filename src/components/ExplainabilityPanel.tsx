import { Info } from 'lucide-react';
import { ConfidenceIndicator } from './ConfidenceIndicator';

interface ExplainabilityPanelProps {
  title: string;
  explanation: string;
  dataPoints: string[];
  confidence: number;
}

export function ExplainabilityPanel({ title, explanation, dataPoints, confidence }: ExplainabilityPanelProps) {
  return (
    <div className="mb-4 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-500/10 rounded-lg">
          <Info className="w-4 h-4 text-blue-400" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-blue-400">{title}</h4>
            <ConfidenceIndicator value={confidence} size="sm" />
          </div>
          
          <p className="text-sm text-slate-300 mb-3">{explanation}</p>
          
          <div className="space-y-1">
            <span className="text-xs text-slate-400 block mb-1">Supporting Data:</span>
            {dataPoints.map((point, index) => (
              <div key={index} className="text-xs text-slate-400 flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
