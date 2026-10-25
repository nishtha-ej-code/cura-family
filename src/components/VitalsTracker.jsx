import React, { useState } from 'react';
import { 
  Activity, 
  Heart, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Calendar, 
  Clock, 
  UserCheck, 
  AlertCircle, 
  CheckCircle2,
  Droplet,
  Info
} from 'lucide-react';
import { getBPClassification, getSugarClassification, formatIndianDate } from '../utils/helpers';

export default function VitalsTracker({ 
  vitals = [], 
  onOpenAddVitalsModal,
  selectedMemberName 
}) {
  const [activeTab, setActiveTab] = useState('bp'); // 'bp' or 'sugar' or 'all'
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Sort vitals by date ascending for plotting
  const sortedVitals = [...vitals].sort((a, b) => new Date(a.date) - new Date(b.date));

  // Latest reading
  const latest = sortedVitals.length > 0 ? sortedVitals[sortedVitals.length - 1] : null;
  const bpInfo = latest ? getBPClassification(latest.systolic, latest.diastolic) : null;
  const sugarInfo = latest ? getSugarClassification(latest.sugarValue, latest.sugarType) : null;

  // Chart dimension helpers
  const svgWidth = 680;
  const svgHeight = 220;
  const padding = { top: 25, right: 30, bottom: 35, left: 45 };
  const graphWidth = svgWidth - padding.left - padding.right;
  const graphHeight = svgHeight - padding.top - padding.bottom;

  // BP Scale: Systolic/Diastolic range roughly 60 to 180 mmHg
  const minBP = 60;
  const maxBP = 180;
  const getYForBP = (val) => {
    const clamped = Math.max(minBP, Math.min(maxBP, val));
    return padding.top + graphHeight - ((clamped - minBP) / (maxBP - minBP)) * graphHeight;
  };

  // Sugar Scale: roughly 60 to 220 mg/dL
  const minSugar = 60;
  const maxSugar = 220;
  const getYForSugar = (val) => {
    const clamped = Math.max(minSugar, Math.min(maxSugar, val));
    return padding.top + graphHeight - ((clamped - minSugar) / (maxSugar - minSugar)) * graphHeight;
  };

  const getX = (index, total) => {
    if (total <= 1) return padding.left + graphWidth / 2;
    return padding.left + (index / (total - 1)) * graphWidth;
  };

  // Generate SVG path for an array of values
  const generatePath = (data, valueKey, getYFn) => {
    if (data.length === 0) return '';
    return data.reduce((acc, curr, idx) => {
      const x = getX(idx, data.length);
      const y = getYFn(curr[valueKey]);
      return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
    }, '');
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs mb-8">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Daily Vitals Tracker
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                ICMR Clinical Reference
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Monitoring blood pressure and blood glucose trends for {selectedMemberName}
            </p>
          </div>
        </div>

        {/* Tab Switcher & Log Vitals Button */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/60 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('bp')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeTab === 'bp' 
                  ? 'bg-white text-teal-800 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Blood Pressure (BP)
            </button>
            <button
              onClick={() => setActiveTab('sugar')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeTab === 'sugar' 
                  ? 'bg-white text-amber-800 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Blood Sugar (Glucose)
            </button>
          </div>

          <button
            onClick={onOpenAddVitalsModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>Log Today's Vitals</span>
          </button>
        </div>
      </div>

      {/* Metric Highlight Cards */}
      {latest && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
          
          {/* BP Card */}
          <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-200/70">
            <div className="flex items-center justify-between text-xs text-teal-800 font-semibold mb-1">
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-teal-600" />
                Latest Blood Pressure
              </span>
              <span className="text-[10px] text-teal-600">{latest.date.slice(5)}</span>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">
                {latest.systolic} / {latest.diastolic}
              </span>
              <span className="text-xs font-bold text-slate-600">mmHg</span>
            </div>
            {bpInfo && (
              <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded-md inline-block border ${bpInfo.color}`}>
                {bpInfo.status}
              </div>
            )}
            <p className="text-[10px] text-slate-600 mt-1 truncate">
              Target: &lt;130/80 mmHg (Geriatric)
            </p>
          </div>

          {/* Blood Sugar Card */}
          <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/70">
            <div className="flex items-center justify-between text-xs text-amber-900 font-semibold mb-1">
              <span className="flex items-center gap-1">
                <Droplet className="w-3.5 h-3.5 text-amber-600" />
                Latest Blood Sugar
              </span>
              <span className="text-[10px] text-amber-700">{latest.sugarType.split(' ')[0]}</span>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">
                {latest.sugarValue}
              </span>
              <span className="text-xs font-bold text-slate-600">mg/dL</span>
            </div>
            {sugarInfo && (
              <div className={`mt-2 text-[10px] font-bold px-2 py-0.5 rounded-md inline-block border ${sugarInfo.color}`}>
                {sugarInfo.status}
              </div>
            )}
            <p className="text-[10px] text-slate-600 mt-1 truncate">
              {latest.sugarType}
            </p>
          </div>

          {/* Pulse / Heart Rate Card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-600 font-semibold mb-1">
              <span>Resting Heart Rate</span>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.2 rounded">Normal</span>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">
                {latest.pulse}
              </span>
              <span className="text-xs font-bold text-slate-600">bpm</span>
            </div>
            <p className="text-[10px] text-slate-600 mt-2">
              Normal resting pulse: 60 - 100 bpm
            </p>
          </div>

          {/* SpO2 Oxygen Card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-600 font-semibold mb-1">
              <span>Blood Oxygen (SpO2)</span>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.2 rounded">Optimal</span>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900">
                {latest.spo2}%
              </span>
              <span className="text-xs font-bold text-slate-600">oxygen</span>
            </div>
            <p className="text-[10px] text-slate-600 mt-2">
              Measured by: <strong className="text-slate-700">{latest.loggedBy.split(' ')[0]}</strong>
            </p>
          </div>

        </div>
      )}

      {/* Interactive SVG Chart Section */}
      <div className="my-6 p-4 rounded-2xl bg-slate-50/70 border border-slate-200">
        
        {/* Chart Legend & Title */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-2 border-b border-slate-200/60">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-800">
              {activeTab === 'bp' ? 'Blood Pressure Trend (Systolic vs Diastolic)' : 'Blood Glucose Trend (Fasting & Post-Prandial)'}
            </span>
            <span className="text-[11px] text-slate-600">Last 7 Checkups</span>
          </div>

          {/* Chart Legends */}
          {activeTab === 'bp' ? (
            <div className="flex items-center gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-teal-600 inline-block" />
                <span className="text-slate-700">Systolic (Top)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-indigo-600 inline-block" />
                <span className="text-slate-700">Diastolic (Bottom)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600">
                <span className="w-4 border-t-2 border-dashed border-slate-400 inline-block" />
                <span>120/80 Target</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                <span className="text-slate-700">Fasting Blood Sugar (FBS)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                <span className="text-slate-700">Post-Meal (PPBS)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600">
                <span className="w-4 border-t-2 border-dashed border-emerald-500 inline-block" />
                <span>ICMR Safe Target</span>
              </div>
            </div>
          )}
        </div>

        {/* The Responsive SVG Plot */}
        <div className="w-full overflow-x-auto">
          <div className="min-w-[640px]">
            <svg 
              viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
              className="w-full h-56 select-none overflow-visible"
            >
              {/* Background Grid Lines & Y-axis labels */}
              {activeTab === 'bp' ? (
                <>
                  {[160, 140, 120, 100, 80].map((val) => {
                    const y = getYForBP(val);
                    return (
                      <g key={val}>
                        <line 
                          x1={padding.left} 
                          y1={y} 
                          x2={svgWidth - padding.right} 
                          y2={y} 
                          stroke={val === 120 || val === 80 ? '#cbd5e1' : '#f1f5f9'} 
                          strokeWidth={val === 120 || val === 80 ? '1.5' : '1'}
                          strokeDasharray={val === 120 || val === 80 ? '4 3' : 'none'}
                        />
                        <text 
                          x={padding.left - 8} 
                          y={y + 4} 
                          textAnchor="end" 
                          className="text-[10px] font-mono fill-slate-400 font-semibold"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}
                </>
              ) : (
                <>
                  {[200, 160, 140, 110, 80].map((val) => {
                    const y = getYForSugar(val);
                    return (
                      <g key={val}>
                        <line 
                          x1={padding.left} 
                          y1={y} 
                          x2={svgWidth - padding.right} 
                          y2={y} 
                          stroke={val === 110 || val === 140 ? '#10b981' : '#f1f5f9'} 
                          strokeWidth={val === 110 || val === 140 ? '1.5' : '1'}
                          strokeDasharray={val === 110 || val === 140 ? '4 3' : 'none'}
                          strokeOpacity={val === 110 || val === 140 ? 0.6 : 1}
                        />
                        <text 
                          x={padding.left - 8} 
                          y={y + 4} 
                          textAnchor="end" 
                          className="text-[10px] font-mono fill-slate-400 font-semibold"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}

              {/* X-axis dates */}
              {sortedVitals.map((v, idx) => {
                const x = getX(idx, sortedVitals.length);
                return (
                  <g key={v.id}>
                    <line 
                      x1={x} 
                      y1={padding.top} 
                      x2={x} 
                      y2={padding.top + graphHeight} 
                      stroke="#f8fafc" 
                      strokeWidth="1" 
                    />
                    <text 
                      x={x} 
                      y={padding.top + graphHeight + 18} 
                      textAnchor="middle" 
                      className="text-[10px] font-semibold fill-slate-500"
                    >
                      {v.date.slice(5)}
                    </text>
                  </g>
                );
              })}

              {/* BP Curves */}
              {activeTab === 'bp' && (
                <>
                  {/* Systolic Line */}
                  <path
                    d={generatePath(sortedVitals, 'systolic', getYForBP)}
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-xs"
                  />

                  {/* Diastolic Line */}
                  <path
                    d={generatePath(sortedVitals, 'diastolic', getYForBP)}
                    fill="none"
                    stroke="#6366F1"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-xs"
                  />

                  {/* Data Points */}
                  {sortedVitals.map((v, idx) => {
                    const x = getX(idx, sortedVitals.length);
                    const ySys = getYForBP(v.systolic);
                    const yDia = getYForBP(v.diastolic);
                    const isHovered = hoveredPoint && hoveredPoint.id === v.id;

                    return (
                      <g key={v.id} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(v)}>
                        {/* Connecting vertical bar between sys and dia */}
                        <line x1={x} y1={ySys} x2={x} y2={yDia} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="2 2" />

                        {/* Systolic Point */}
                        <circle cx={x} cy={ySys} r={isHovered ? 6 : 4.5} fill="#0D9488" stroke="#ffffff" strokeWidth="2" />
                        <text x={x} y={ySys - 8} textAnchor="middle" className="text-[10px] font-bold fill-teal-900">
                          {v.systolic}
                        </text>

                        {/* Diastolic Point */}
                        <circle cx={x} cy={yDia} r={isHovered ? 6 : 4.5} fill="#6366F1" stroke="#ffffff" strokeWidth="2" />
                        <text x={x} y={yDia + 14} textAnchor="middle" className="text-[10px] font-bold fill-indigo-900">
                          {v.diastolic}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}

              {/* Sugar Curves */}
              {activeTab === 'sugar' && (
                <>
                  {/* Sugar Line */}
                  <path
                    d={generatePath(sortedVitals, 'sugarValue', getYForSugar)}
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-xs"
                  />

                  {/* Data Points */}
                  {sortedVitals.map((v, idx) => {
                    const x = getX(idx, sortedVitals.length);
                    const y = getYForSugar(v.sugarValue);
                    const isHovered = hoveredPoint && hoveredPoint.id === v.id;
                    const isFasting = v.sugarType.includes('Fasting');

                    return (
                      <g key={v.id} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(v)}>
                        <circle 
                          cx={x} 
                          cy={y} 
                          r={isHovered ? 7 : 5} 
                          fill={isFasting ? '#D97706' : '#E11D48'} 
                          stroke="#ffffff" 
                          strokeWidth="2" 
                        />
                        <text x={x} y={y - 8} textAnchor="middle" className="text-[10px] font-bold fill-amber-950">
                          {v.sugarValue}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}
            </svg>
          </div>
        </div>

        {/* Hover Tooltip Info Banner */}
        {hoveredPoint && (
          <div className="mt-3 p-3 rounded-xl bg-white border border-teal-200 text-xs flex flex-wrap items-center justify-between gap-3 animate-in fade-in duration-150">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-teal-600" />
              <span className="font-bold text-slate-800">
                {formatIndianDate(hoveredPoint.date)} at {hoveredPoint.time}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span>BP: <strong className="text-teal-700">{hoveredPoint.systolic}/{hoveredPoint.diastolic} mmHg</strong></span>
              <span>Sugar: <strong className="text-amber-700">{hoveredPoint.sugarValue} mg/dL</strong> ({hoveredPoint.sugarType})</span>
              <span>Pulse: <strong>{hoveredPoint.pulse} bpm</strong></span>
              <span className="text-slate-600">Logged by: <em>{hoveredPoint.loggedBy}</em></span>
            </div>
          </div>
        )}

      </div>

      {/* Recent Vitals Log History Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
          Detailed Vitals History & Clinical Assessment
        </h3>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
              <tr>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Blood Pressure</th>
                <th className="py-3 px-4">BP Classification</th>
                <th className="py-3 px-4">Blood Sugar</th>
                <th className="py-3 px-4">Pulse / SpO2</th>
                <th className="py-3 px-4">Logged By</th>
                <th className="py-3 px-4">Observation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {[...sortedVitals].reverse().map((reading) => {
                const readingBP = getBPClassification(reading.systolic, reading.diastolic);
                const readingSugar = getSugarClassification(reading.sugarValue, reading.sugarType);

                return (
                  <tr key={reading.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4 font-medium whitespace-nowrap">
                      <div>{formatIndianDate(reading.date)}</div>
                      <div className="text-[10px] text-slate-600 font-mono">{reading.time}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-bold text-slate-900 text-sm">
                        {reading.systolic} / {reading.diastolic}
                      </span>{' '}
                      <span className="text-[10px] text-slate-600">mmHg</span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${readingBP.color}`}>
                        {readingBP.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-bold text-slate-900">
                        {reading.sugarValue} mg/dL
                      </div>
                      <div className="text-[10px] text-slate-600">{reading.sugarType}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-mono">
                      {reading.pulse} bpm • {reading.spo2}%
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-slate-600 font-medium">
                      {reading.loggedBy}
                    </td>
                    <td className="py-3 px-4 text-slate-600 max-w-[200px] truncate" title={reading.notes}>
                      {reading.notes || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
