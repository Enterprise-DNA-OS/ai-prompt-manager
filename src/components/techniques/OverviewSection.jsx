import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';

export function OverviewSection({ technique }) {
  return (
    <div className="space-y-8">
      {/* Why It Works */}
      <div>
        <h3 className="text-xl font-semibold mb-3 flex items-center gap-2 font-poppins">
          <Lightbulb className="w-5 h-5" style={{ color: '#f2b347' }} />
          Why It Works
        </h3>
        <p className="text-gray-700 leading-relaxed">{technique.whyItWorks}</p>
      </div>

      {/* When to Use */}
      <div>
        <h3 className="text-xl font-semibold mb-3 flex items-center gap-2 font-poppins">
          <CheckCircle2 className="w-5 h-5" style={{ color: '#6654f5' }} />
          When to Use
        </h3>
        <ul className="space-y-2">
          {technique.whenToUse.map((use, idx) => (
            <li key={idx} className="flex gap-3">
              <span style={{ color: '#6654f5' }} className="mt-1">•</span>
              <span className="text-gray-700">{use}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* When NOT to Use */}
      <div>
        <h3 className="text-xl font-semibold mb-3 flex items-center gap-2 font-poppins">
          <XCircle className="w-5 h-5" style={{ color: '#ca5a8b' }} />
          When NOT to Use
        </h3>
        <ul className="space-y-2">
          {technique.notEffectiveFor.map((scenario, idx) => (
            <li key={idx} className="flex gap-3">
              <span style={{ color: '#ca5a8b' }} className="mt-1">•</span>
              <span className="text-gray-700">{scenario}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
