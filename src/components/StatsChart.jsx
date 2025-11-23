import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function StatsChart({stats=[]}){
  const data = stats.map(s=>({stat: s.stat.name, value: s.base_stat}));
  return (
    <div style={{width:"100%", height: 300}}>
      <ResponsiveContainer>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="stat" />
          <PolarRadiusAxis angle={30} domain={[0,150]} />
          <Radar name="Status" dataKey="value" stroke="#6D28D9" fill="#7C3AED" fillOpacity={0.4} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
