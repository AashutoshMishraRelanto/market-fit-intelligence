import React, { useState } from 'react';
import IdeaInput from './IdeaInput';
import VerdictCard from './VerdictCard';
import CompetitorMatrix from './CompetitorMatrix';
import PricingPanel from './PricingPanel';
import PainPointClusters from './PainPointClusters';
import FeatureGapTable from './FeatureGapTable';
import EvidenceFeed from './EvidenceFeed';
import ChatAssistant from './ChatAssistant';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeIdea = async (idea) => {
    setLoading(true);
    try {
      const res = await fetch('http://127.0.0.1:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea })
      });
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error('Error analyzing idea:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <IdeaInput onAnalyze={analyzeIdea} loading={loading} />
        {data && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full items-start pb-10">
            <div className="lg:col-span-2 space-y-6">
              <VerdictCard verdict={data.verdict} score={data.opportunity_score} />
              <CompetitorMatrix competitors={data.competitors} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PainPointClusters painPoints={data.pain_points} />
                <FeatureGapTable featureGaps={data.feature_gaps} />
              </div>
              <PricingPanel pricing={data.pricing} />
            </div>
            
            <div className="flex flex-col gap-6 lg:sticky lg:top-6 lg:h-[calc(100vh-140px)]">
              <div className="flex-1 min-h-[300px]">
                <EvidenceFeed evidence={data.evidence} />
              </div>
              <div className="flex-1 min-h-[350px]">
                <ChatAssistant report={data} />
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
