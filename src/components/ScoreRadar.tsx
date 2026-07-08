import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import type { DimensionScores } from '../types';
import { dimensionLabels } from '../utils/scoring';

interface Props {
  scores: DimensionScores;
}

export default function ScoreRadar({ scores }: Props) {
  const data = Object.entries(scores).map(([key, value]) => ({
    dimension: dimensionLabels[key as keyof DimensionScores],
    score: value
  }));

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="#E9D5FF" />
          <PolarAngleAxis dataKey="dimension" tick={{ fill: '#5B526D', fontSize: 12, fontWeight: 700 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip />
          <Radar
            name="Match"
            dataKey="score"
            stroke="#8B5CF6"
            fill="#EC4899"
            fillOpacity={0.24}
            strokeWidth={3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

