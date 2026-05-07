"use client";

import React, { useState, useMemo } from "react";
import { 
  FileText, 
  Globe, 
  Fish, 
  Filter, 
  Search, 
  Droplet,
  Activity,
  ExternalLink,
  Map,
  Beaker
} from "lucide-react";
import { useDashboardData } from "../hooks/useDashboardData";
import { DynamicChart, ChemicalConcentrationChart } from "../components/charts/Charts";
import { CircularitySankey, SustainabilityRadar, DangerZoneHeatmap } from "../components/charts/PlotlyCharts";

export default function Dashboard() {
  const { data, circularityData, loading } = useDashboardData();

  // Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPais, setSelectedPais] = useState("Todos");
  const [selectedSistema, setSelectedSistema] = useState("Todos");

  // Filtered Data
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchSearch = item.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.autoria.toLowerCase().includes(searchTerm.toLowerCase());
      const matchPais = selectedPais === "Todos" || item.pais === selectedPais;
      const matchSistema = selectedSistema === "Todos" || item.sistema === selectedSistema;
      
      return matchSearch && matchPais && matchSistema;
    });
  }, [data, searchTerm, selectedPais, selectedSistema]);

  // Derived Options for Selects
  const paisesOptions = ["Todos", ...Array.from(new Set(data.map(d => d.pais))).filter(Boolean)];
  const sistemasOptions = ["Todos", ...Array.from(new Set(data.map(d => d.sistema))).filter(Boolean)];

  // KPIs
  const totalArticles = filteredData.length;
  const uniqueCountries = new Set(filteredData.map(d => d.pais)).size;
  const uniqueSpecies = new Set(filteredData.map(d => d.especie)).size;

  // Chart Data: Articles by Country
  const dataByCountry = useMemo(() => {
    const counts = filteredData.reduce((acc, curr) => {
      acc[curr.pais] = (acc[curr.pais] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, [filteredData]);

  // Chart Data: Cultivation System
  const dataBySystem = useMemo(() => {
    const counts = filteredData.reduce((acc, curr) => {
      acc[curr.sistema] = (acc[curr.sistema] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredData]);

  // Chart Data: Species
  const dataBySpecies = useMemo(() => {
    const counts = filteredData.reduce((acc, curr) => {
      acc[curr.especie] = (acc[curr.especie] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 5);
  }, [filteredData]);

  // Chart Data: Waste Source
  const dataByWasteSource = useMemo(() => {
    const counts = filteredData.reduce((acc, curr) => {
      const src = curr.src_cat || "Não Especificado";
      acc[src] = (acc[src] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, [filteredData]);

  // Chart Data: Chemical Metrics Frequencies
  const chemicalMetricsData = useMemo(() => {
    const metrics: Record<string, number> = {
      "DBO": 0, "DQO": 0, "TOC": 0, "Nitrato/Nitrito": 0, "Amônia/Amônio": 0, "Fosfato": 0, "Sulfato": 0, "Metais/Íons": 0
    };

    filteredData.forEach(item => {
      // Look into the JSON text fields
      const combinedText = `${item.fisicoQuimicos || ''} ${item.materiaOrganicaText || ''} ${item.nutrientesText || ''} ${item.ionsText || ''}`.toLowerCase();
      
      if (combinedText.includes("dbo")) metrics["DBO"]++;
      if (combinedText.includes("dqo")) metrics["DQO"]++;
      if (combinedText.includes("toc") || combinedText.includes("carbono orgânico")) metrics["TOC"]++;
      if (combinedText.includes("nitrato") || combinedText.includes("no3") || combinedText.includes("nitrito")) metrics["Nitrato/Nitrito"]++;
      if (combinedText.includes("amônia") || combinedText.includes("amônio") || combinedText.includes("tan")) metrics["Amônia/Amônio"]++;
      if (combinedText.includes("fosfato") || combinedText.includes("fósforo") || combinedText.includes("po4")) metrics["Fosfato"]++;
      if (combinedText.includes("sulfato") || combinedText.includes("so4")) metrics["Sulfato"]++;
      if (combinedText.includes("cádmio") || combinedText.includes("chumbo") || combinedText.includes("arsênio") || combinedText.includes("ferro") || combinedText.includes("cobre")) metrics["Metais/Íons"]++;
    });

    return Object.entries(metrics).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, [filteredData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        <p className="text-gray-500 font-medium">Extraindo inteligência profunda via Python...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-12">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-black" />
            <div>
              <h1 className="text-xl font-bold tracking-tight">Aquicultura Circular</h1>
              <p className="text-xs text-gray-500 font-medium">Revisão Sistemática por João Ito</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Buscar artigo ou autor..." 
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent w-full sm:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors">
              <Filter className="h-4 w-4 text-gray-500" />
              <select 
                className="bg-transparent text-sm focus:outline-none appearance-none pr-4 cursor-pointer font-medium"
                value={selectedPais}
                onChange={(e) => setSelectedPais(e.target.value)}
              >
                {paisesOptions.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            
            <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors">
              <Droplet className="h-4 w-4 text-gray-500" />
              <select 
                className="bg-transparent text-sm focus:outline-none appearance-none pr-4 max-w-[150px] truncate cursor-pointer font-medium"
                value={selectedSistema}
                onChange={(e) => setSelectedSistema(e.target.value)}
              >
                {sistemasOptions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm flex items-center gap-4 hover:border-gray-300 transition-colors">
            <div className="p-3 bg-gray-100 rounded-xl">
              <FileText className="h-6 w-6 text-black" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Artigos Analisados</p>
              <h3 className="text-3xl font-bold">{totalArticles}</h3>
            </div>
          </div>
          
          <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm flex items-center gap-4 hover:border-gray-300 transition-colors">
            <div className="p-3 bg-gray-100 rounded-xl">
              <Globe className="h-6 w-6 text-black" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Países Mapeados</p>
              <h3 className="text-3xl font-bold">{uniqueCountries}</h3>
            </div>
          </div>

          <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm flex items-center gap-4 hover:border-gray-300 transition-colors">
            <div className="p-3 bg-gray-100 rounded-xl">
              <Fish className="h-6 w-6 text-black" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Espécies Estudadas</p>
              <h3 className="text-3xl font-bold">{uniqueSpecies}</h3>
            </div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DynamicChart 
            title="Trabalhos por País" 
            subtitle="Distribuição geográfica das pesquisas publicadas" 
            data={dataByCountry} 
            allowedTypes={['bar', 'pie', 'radar']}
            icon={Map}
            horizontal={true}
            descFormat={(v) => <>Identificamos <strong className="text-black">{v}</strong> artigo(s) analisando este país.</>}
          />
          <DynamicChart 
            title="Sistemas de Cultivo" 
            subtitle="Proporção dos diferentes tipos de sistemas estudados" 
            data={dataBySystem} 
            allowedTypes={['pie', 'bar', 'radar']}
            icon={Droplet}
            descFormat={(v) => <>Este sistema é o foco de <strong className="text-black">{v}</strong> pesquisa(s).</>}
          />
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <DynamicChart 
            title="Top Espécies Cultivadas" 
            subtitle="Espécies mais recorrentes nas análises de dejetos" 
            data={dataBySpecies} 
            allowedTypes={['bar', 'pie', 'line']}
            icon={Fish}
            descFormat={(v) => <>Encontramos <strong className="text-black">{v}</strong> estudo(s) para esta espécie.</>}
          />
          <DynamicChart 
            title="Fontes de Resíduo" 
            subtitle="Origem física dos efluentes mapeados" 
            data={dataByWasteSource} 
            allowedTypes={['pie', 'bar', 'radar']}
            icon={Droplet}
            descFormat={(v) => <>Temos <strong className="text-black">{v}</strong> menções como origem de resíduo.</>}
          />
          <DynamicChart 
            title="Frequência de Métricas Químicas" 
            subtitle="Mapeamento de citações de compostos" 
            data={chemicalMetricsData} 
            allowedTypes={['bar', 'radar']}
            icon={Beaker}
            horizontal={true}
            descFormat={(v) => <>Foram registradas <strong className="text-black">{v}</strong> menções e medições desta métrica.</>}
          />
        </div>

        {/* --- DEEP ANALYTICS PYTHON CHART --- */}
        <ChemicalConcentrationChart data={filteredData} />

        {/* --- ADVANCED CIRCULARITY ANALYTICS (PLOTLY) --- */}
        {circularityData && (
          <div className="mt-12 mb-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight border-l-4 border-black pl-3 py-1">Análise de Circularidade e Balanço de Massa</h2>
              <p className="text-gray-500 mt-2">
                Simulações multidimensionais baseadas em modelos matemáticos acadêmicos. Todos os dados são extraídos nativamente da revisão de literatura.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <CircularitySankey data={circularityData.sankey} />
              <SustainabilityRadar data={circularityData.radar} />
            </div>
            
            <DangerZoneHeatmap data={circularityData.heatmap} />
          </div>
        )}

        {/* Data Table */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden mt-8">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
            <div>
               <h3 className="text-lg font-semibold flex items-center gap-2">
                 <FileText className="w-5 h-5 text-gray-600" />
                 Base de Dados Detalhada
               </h3>
               <p className="text-xs text-gray-500 mt-1">Ref. Revisão Sistemática (Quadro 1)</p>
            </div>
            <span className="text-sm font-medium bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">{filteredData.length} resultados</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-white border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 font-semibold">Trabalho (Referência)</th>
                  <th className="px-6 py-4 font-semibold">Sistema / Espécie</th>
                  <th className="px-6 py-4 font-semibold">Tipo de Dejeto</th>
                  <th className="px-6 py-4 font-semibold min-w-[200px]">Matéria Orgânica</th>
                  <th className="px-6 py-4 font-semibold min-w-[200px]">Nutrientes / Íons</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredData.map((item, i) => (
                  <tr key={i} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-black line-clamp-2" title={item.titulo}>{item.titulo}</p>
                      <a 
                        href={`https://scholar.google.com/scholar?q=${encodeURIComponent(item.titulo)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 hover:underline mt-1 inline-flex items-center gap-1 font-medium transition-colors"
                      >
                        {item.autoria} • {item.pais}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2 items-start">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded border border-gray-200 text-xs font-semibold bg-white text-gray-800">
                          {item.sistema}
                        </span>
                        <span className="text-gray-600 font-medium">🐟 {item.especie}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">{item.tipoDejeto}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.fonteResiduo}</p>
                    </td>
                    <td className="px-6 py-4 text-gray-600 whitespace-pre-wrap leading-relaxed">
                      {item.materiaOrganicaText || "-"}
                    </td>
                    <td className="px-6 py-4 text-gray-600 whitespace-pre-wrap leading-relaxed">
                      <p>{item.nutrientesText}</p>
                      {item.ionsText && (
                        <p className="text-xs text-red-600 mt-2 border border-red-200 bg-red-50/50 px-2 py-1 rounded inline-block font-medium">
                          {item.ionsText}
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredData.length === 0 && (
            <div className="p-16 flex flex-col items-center justify-center text-center text-gray-500 bg-gray-50">
              <Search className="h-8 w-8 mb-4 text-gray-400" />
              <p className="text-lg font-medium text-gray-800">Nenhum resultado encontrado</p>
              <p className="mt-1">Tente ajustar seus filtros de busca ou remover algumas restrições.</p>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}
