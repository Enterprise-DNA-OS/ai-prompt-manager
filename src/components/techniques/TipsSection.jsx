import { AlertCircle, Lightbulb } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function TipsSection({ technique }) {
  return (
    <div className="space-y-8">
      {/* Common Mistakes */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold flex items-center gap-2 font-poppins">
          <AlertCircle className="w-5 h-5" style={{ color: '#ca5a8b' }} />
          Common Mistakes
        </h3>
        <div className="grid gap-3">
          {technique.commonMistakes.map((mistake, idx) => (
            <Card key={idx} className="p-4" style={{ backgroundColor: '#f9f3fd', borderColor: '#e9d5ff', borderWidth: '1px' }}>
              <p className="text-gray-800 text-sm">{mistake}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Pro Tips */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold flex items-center gap-2 font-poppins">
          <Lightbulb className="w-5 h-5" style={{ color: '#f2b347' }} />
          Pro Tips
        </h3>
        <div className="grid gap-3">
          {technique.tips.map((tip, idx) => (
            <Card key={idx} className="p-4" style={{ backgroundColor: '#fffbf0', borderColor: '#ffe8c0', borderWidth: '1px' }}>
              <p className="text-gray-800 text-sm">{tip}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
