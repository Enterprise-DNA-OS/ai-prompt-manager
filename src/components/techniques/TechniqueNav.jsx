import { Button } from '@/components/ui/button';

export function TechniqueNav({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'examples', label: 'Examples' },
    { id: 'tips', label: 'Tips & Pitfalls' },
    { id: 'related', label: 'Related' }
  ];

  return (
    <div className="border-b border-gray-200 mb-8 overflow-x-auto">
      <div className="flex gap-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`pb-3 font-poppins font-medium text-base whitespace-nowrap transition-all border-b-2 ${
              activeTab === tab.id
                ? 'text-[#0b0c18] border-b-[#6654f5]'
                : 'text-gray-600 border-b-transparent hover:text-[#0b0c18]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
