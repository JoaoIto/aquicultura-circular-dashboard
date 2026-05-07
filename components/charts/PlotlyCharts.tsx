"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Activity, Layers, Droplet } from "lucide-react";

// Dynamically import Plotly to avoid SSR issues (window is not defined)
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false, loading: () => <div className="h-full flex items-center justify-center text-gray-400">Carregando motor matemático...</div> });

export function CircularitySankey({ data }: { data: any }) {
  if (!data) return null;

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Activity className="w-5 h-5 text-green-500" />
          Mapeamento de Circularidade dos Resíduos
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          Este diagrama ilustra como os subprodutos fluem na literatura científica. Você pode observar a origem do resíduo à esquerda (ex: Sistema RAS) gerando uma fonte específica (ex: Lodo) e seu respectivo potencial de reutilização documentado (ex: Biometano ou Ração), evidenciando as rotas da economia circular.
        </p>
      </div>
      <div className="h-96 w-full">
        <Plot
          data={[
            {
              type: "sankey",
              orientation: "h",
              node: {
                pad: 15,
                thickness: 20,
                line: { color: "black", width: 0.5 },
                label: data.nodes,
                color: data.nodes.map(() => "#8b5cf6") // Can customize colors per node if needed
              },
              link: {
                source: data.sources,
                target: data.targets,
                value: data.values,
                color: "rgba(139, 92, 246, 0.2)"
              }
            }
          ] as any}
          layout={{
            margin: { l: 0, r: 0, b: 0, t: 0 },
            font: { family: "Inter, sans-serif", size: 11, color: "#374151" },
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor: "rgba(0,0,0,0)",
            autosize: true
          }}
          useResizeHandler={true}
          style={{ width: "100%", height: "100%" }}
          config={{ displayModeBar: false }}
        />
      </div>
    </div>
  );
}

export function SustainabilityRadar({ data }: { data: any }) {
  if (!data) return null;

  const traces = Object.keys(data).map((sys, i) => {
    const sysData = data[sys];
    return {
      type: 'scatterpolar',
      r: sysData.map((d: any) => d.A),
      theta: sysData.map((d: any) => d.subject),
      fill: 'toself',
      name: sys,
      opacity: 0.6
    };
  });

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-500" />
          Comparativo de Impacto por Sistema de Cultivo
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          Este gráfico polar compara as concentrações médias máximas de poluentes (como Nitrato, DQO e Sulfato) entre os diferentes sistemas de aquicultura. Os eixos estão normalizados: quanto mais a borda se aproxima da extremidade, maior é o acúmulo daquele elemento naquele ecossistema.
        </p>
      </div>
      <div className="h-96 w-full">
        <Plot
          data={traces as any}
          layout={{
            polar: {
              radialaxis: {
                visible: true,
                range: [0, 100],
                showticklabels: false
              }
            },
            showlegend: true,
            legend: { orientation: "h", y: -0.1 },
            margin: { l: 30, r: 30, b: 20, t: 30 },
            font: { family: "Inter, sans-serif", size: 11, color: "#374151" },
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor: "rgba(0,0,0,0)",
            autosize: true
          }}
          useResizeHandler={true}
          style={{ width: "100%", height: "100%" }}
          config={{ displayModeBar: false }}
        />
      </div>
    </div>
  );
}

export function DangerZoneHeatmap({ data }: { data: any }) {
  if (!data) return null;

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow col-span-1 lg:col-span-2">
      <div className="mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Droplet className="w-5 h-5 text-red-500" />
          Matriz de Risco Ambiental (Níveis Críticos)
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          Esta visualização térmica destaca as concentrações absolutas letais ou altamente orgânicas reportadas. As áreas mais quentes (vermelhas) indicam os picos de contaminação cruzados entre o sistema utilizado e a toxina específica, exigindo maior atenção no tratamento.
        </p>
      </div>
      <div className="h-96 w-full">
        <Plot
          data={[
            {
              z: data.z,
              x: data.x,
              y: data.y,
              type: 'heatmap',
              hoverongaps: false,
              colorscale: 'YlOrRd', // Yellow-Orange-Red
            }
          ] as any}
          layout={{
            margin: { l: 80, r: 20, b: 100, t: 20 },
            font: { family: "Inter, sans-serif", size: 11, color: "#374151" },
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor: "rgba(0,0,0,0)",
            autosize: true
          }}
          useResizeHandler={true}
          style={{ width: "100%", height: "100%" }}
          config={{ displayModeBar: false }}
        />
      </div>
    </div>
  );
}
