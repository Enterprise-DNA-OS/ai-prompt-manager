import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTechnique } from '@/hooks/techniques/useTechnique';
import { TechniqueHeader } from '@/components/techniques/TechniqueHeader';
import { TechniqueNav } from '@/components/techniques/TechniqueNav';
import { OverviewSection } from '@/components/techniques/OverviewSection';
import { ExamplesSection } from '@/components/techniques/ExamplesSection';
import { TipsSection } from '@/components/techniques/TipsSection';
import { RelatedTechniques } from '@/components/techniques/RelatedTechniques';
import { PageLoader } from '@/components/common/LoadingStates';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

function TechniqueDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isFavorited, setIsFavorited] = useState(false);

  const { data: technique, isLoading, error } = useTechnique(slug);

  if (isLoading) {
    return <PageLoader message="Loading technique..." />;
  }

  if (error || !technique) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 font-poppins">Technique Not Found</h1>
          <Button onClick={() => navigate(-1)} className="font-poppins">
            Back to Techniques
          </Button>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: technique.title,
        text: technique.description,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  const handleTryExample = (prompt) => {
    // TODO: Open prompt editor with pre-filled prompt
    console.log('Try example:', prompt);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="gap-2 mb-4 font-poppins"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Techniques
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Page Header */}
        <TechniqueHeader
          technique={technique}
          isFavorited={isFavorited}
          onFavoriteToggle={() => setIsFavorited(!isFavorited)}
          onShare={handleShare}
        />

        {/* Tab Navigation */}
        <TechniqueNav activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Tab Content */}
        <div className="mb-12">
          {activeTab === 'overview' && <OverviewSection technique={technique} />}
          {activeTab === 'examples' && (
            <ExamplesSection
              technique={technique}
              onTryExample={handleTryExample}
            />
          )}
          {activeTab === 'tips' && <TipsSection technique={technique} />}
          {activeTab === 'related' && (
            <RelatedTechniques relatedSlugs={technique.relatedTechniques} />
          )}
        </div>
      </div>
    </div>
  );
}

export default TechniqueDetail;
