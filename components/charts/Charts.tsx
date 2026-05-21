import React, { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter, ZAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { Info, Map, Droplet, Beaker, BarChart2, PieChart as PieIcon, Activity, Zap } from "lucide-react";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#14b8a6", "#f43f5e"];

// --- CUSTOM TOOLTIPS ---
// ... (Keeping Tooltip components simple and contextual)
const BaseTooltip = ({ active, payload, icon: Icon, titleFormat, descFormat }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white border border-gray-200 p-3 rounded-lg shadow-lg text-sm max-w-[250px] z-50">
        <p className="font-semibold text-gray-800 mb-1 flex items-center gap-1">
          {Icon && <Icon className="w-4 h-4 text-blue-500" />} 
          {titleFormat(data.name)}
        </p>
        <p className="text-gray-600">
          {descFormat(data.value)}
        </p>
      </div>
    );
  }
  return null;
};

// --- DYNAMIC CHART WRAPPER ---
type ChartType = 'bar' | 'pie' | 'line' | 'radar';

interface DynamicChartProps {
  title: string;
  subtitle: string;
  data: { name: string; value: number }[];
  allowedTypes?: ChartType[];
  icon: any;
  titleFormat?: (name: string) => string;
  descFormat?: (value: number) => React.ReactNode;
  horizontal?: boolean;
}

export function DynamicChart({ 
  title, subtitle, data, allowedTypes = ['bar', 'pie', 'line'], 
  icon, titleFormat = (n) => n, descFormat = (v) => <strong className="text-black">{v}</strong>,
  horizontal = false
}: DynamicChartProps) {
  const [type, setType] = useState<ChartType>(allowedTypes[0]);

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
        
        {/* VIEW TOGGLES */}
        {allowedTypes.length > 1 && (
          <div className="flex bg-gray-100 p-1 rounded-lg">
            {allowedTypes.includes('bar') && (
              <button onClick={() => setType('bar')} className={`p-1.5 rounded-md transition-colors ${type === 'bar' ? 'bg-white shadow text-blue-600' : 'text-gray-400 hover:text-gray-600'}`} title="Gráfico de Barras">
                <BarChart2 className="w-4 h-4" />
              </button>
            )}
            {allowedTypes.includes('pie') && (
              <button onClick={() => setType('pie')} className={`p-1.5 rounded-md transition-colors ${type === 'pie' ? 'bg-white shadow text-blue-600' : 'text-gray-400 hover:text-gray-600'}`} title="Gráfico de Rosca">
                <PieIcon className="w-4 h-4" />
              </button>
            )}
            {allowedTypes.includes('line') && (
              <button onClick={() => setType('line')} className={`p-1.5 rounded-md transition-colors ${type === 'line' ? 'bg-white shadow text-blue-600' : 'text-gray-400 hover:text-gray-600'}`} title="Gráfico de Linhas">
                <Activity className="w-4 h-4" />
              </button>
            )}
            {allowedTypes.includes('radar') && (
              <button onClick={() => setType('radar')} className={`p-1.5 rounded-md transition-colors ${type === 'radar' ? 'bg-white shadow text-blue-600' : 'text-gray-400 hover:text-gray-600'}`} title="Gráfico Radar">
                <Zap className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex-1 h-[320px] w-full mt-4">
        <ResponsiveContainer width="100%" height={320}>
          {type === 'bar' ? (
            <BarChart data={data} layout={horizontal ? "vertical" : "horizontal"} margin={{ top: 5, right: 30, left: horizontal ? 40 : 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={!horizontal} horizontal={horizontal} stroke="#f0f0f0" />
              {horizontal ? (
                <>
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" tick={{fontSize: 12}} width={100} />
                </>
              ) : (
                <>
                  <XAxis dataKey="name" tick={{fontSize: 12}} />
                  <YAxis />
                </>
              )}
              <Tooltip content={<BaseTooltip icon={icon} titleFormat={titleFormat} descFormat={descFormat} />} cursor={{fill: '#f9fafb'}} />
              <Bar dataKey="value" radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}>
                {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Bar>
            </BarChart>
          ) : type === 'pie' ? (
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip content={<BaseTooltip icon={icon} titleFormat={titleFormat} descFormat={descFormat} />} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          ) : type === 'line' ? (
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{fontSize: 12}} />
              <YAxis />
              <Tooltip content={<BaseTooltip icon={icon} titleFormat={titleFormat} descFormat={descFormat} />} />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{r: 6, fill: "#3b82f6", strokeWidth: 2, stroke: "#fff"}} activeDot={{r: 8}} />
            </LineChart>
          ) : (
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="name" tick={{fontSize: 11}} />
              <PolarRadiusAxis />
              <Radar name="Frequência" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
              <Tooltip content={<BaseTooltip icon={icon} titleFormat={titleFormat} descFormat={descFormat} />} />
            </RadarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// --- DEEP ANALYTICS CHARTS (PYTHON DATA) ---

export function ChemicalConcentrationChart({ data }: { data: any[] }) {
  // data comes from advanced_data.json -> extractedMetrics
  const [selectedMetric, setSelectedMetric] = useState("Geral (Mapa de Calor)");
  
  // Available metrics across all articles
  const rawMetrics = Array.from(new Set(data.flatMap(d => Object.keys(d.extractedMetrics || {}))));
  const availableMetrics = ["Geral (Mapa de Calor)", ...rawMetrics];
  
  if (rawMetrics.length === 0) return null;

  // Render logic for "Geral" (Heatmap)
  let content;
  if (selectedMetric === "Geral (Mapa de Calor)") {
    // Compute max values for each metric to normalize sizes (0 to 100)
    const maxValues: Record<string, number> = {};
    data.forEach(d => {
      Object.entries(d.extractedMetrics || {}).forEach(([metric, val]: [string, any]) => {
        if (!maxValues[metric] || val.max > maxValues[metric]) {
          maxValues[metric] = val.max;
        }
      });
    });

    const heatmapData: any[] = [];
    data.forEach((d, i) => {
      Object.entries(d.extractedMetrics || {}).forEach(([metric, val]: [string, any]) => {
        heatmapData.push({
          articleName: d.autoria.split(',')[0],
          title: d.titulo,
          metric: metric,
          value: val.max,
          unit: val.unit,
          normalizedSize: (val.max / maxValues[metric]) * 800, // ZAxis range mapping
          x: d.autoria.split(',')[0]
        });
      });
    });

    content = (
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="x" 
            type="category" 
            tick={{fontSize: 11}} 
            angle={-45} 
            textAnchor="end" 
          />
          <YAxis 
            dataKey="metric" 
            type="category" 
            tick={{fontSize: 12, fontWeight: 500}} 
            width={80}
            axisLine={false}
            tickLine={false}
          />
          <ZAxis type="number" dataKey="normalizedSize" range={[50, 600]} />
          <Tooltip 
            cursor={{strokeDasharray: '3 3'}}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const pd = payload[0].payload;
                return (
                  <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-xl text-sm w-[280px] z-50">
                    <p className="font-semibold text-purple-700 mb-1">{pd.articleName}</p>
                    <p className="text-xs text-gray-500 mb-3">{pd.title}</p>
                    <div className="flex items-center justify-between bg-purple-50 p-2 rounded border border-purple-100">
                      <span className="font-medium text-purple-900">{pd.metric}</span>
                      <span className="font-bold text-lg text-purple-700">{pd.value} <span className="text-xs">{pd.unit}</span></span>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Scatter data={heatmapData} fill="#8b5cf6" opacity={0.7} />
        </ScatterChart>
      </ResponsiveContainer>
    );
  } else {
    // Render logic for specific metric (Bar Chart)
    const chartData = data
      .filter(d => d.extractedMetrics && d.extractedMetrics[selectedMetric])
      .map(d => ({
        name: d.autoria.split(',')[0],
        value: d.extractedMetrics[selectedMetric].max,
        unit: d.extractedMetrics[selectedMetric].unit,
        title: d.titulo,
        sistema: d.sistema
      }))
      .sort((a, b) => b.value - a.value);

    content = chartData.length > 0 ? (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{fontSize: 11}} angle={-45} textAnchor="end" />
          <YAxis label={{ value: chartData[0]?.unit, angle: -90, position: 'insideLeft', style: {textAnchor: 'middle'} }} />
          <Tooltip 
            cursor={{fill: '#f9fafb'}}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const pd = payload[0].payload;
                return (
                  <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-xl text-sm w-[280px] z-50">
                    <p className="font-semibold text-purple-700 mb-1">{pd.name}</p>
                    <p className="text-xs text-gray-500 mb-3">{pd.title}</p>
                    <div className="flex items-center justify-between bg-purple-50 p-2 rounded border border-purple-100">
                      <span className="font-medium text-purple-900">{selectedMetric} Max</span>
                      <span className="font-bold text-lg text-purple-700">{pd.value} <span className="text-xs">{pd.unit}</span></span>
                    </div>
                    <div className="mt-2 text-xs text-gray-600 flex items-center gap-1">
                      <Droplet className="w-3 h-3 text-blue-500" /> Sistema: {pd.sistema}
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    ) : (
      <div className="h-full flex items-center justify-center text-gray-400">
        Nenhum valor numérico quantificável encontrado para {selectedMetric}.
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow col-span-1 lg:col-span-2">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Beaker className="w-5 h-5 text-purple-500" />
            Concentração Numérica Extraída
          </h3>
          <p className="text-xs text-gray-500">
            Valores reais extraídos dos textos pelo script Python. O Mapa de Calor mostra a intensidade relativa.
          </p>
        </div>
        
        <select 
          className="bg-gray-50 border border-gray-200 text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 block p-2 font-medium"
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e.target.value)}
        >
          {availableMetrics.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div className="h-96">
        {content}
      </div>
    </div>
  );
}
