import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Database, BarChart2, Table as TableIcon } from 'lucide-react';
import { DataTable, ColumnDef } from './DataTable';

export interface ChartDef {
  key: string;
  render: (data: any[]) => React.ReactNode;
}

export interface QuadroSectionProps {
  id: string;
  numero: number;
  titulo: string;
  descricao: string;
  data: any[];
  columns: ColumnDef[];
  charts: ChartDef[];
  filterKey?: string;
  filterLabel?: string;
  forceView?: 'tabela' | 'graficos';
}

export function QuadroSection({
  id,
  numero,
  titulo,
  descricao,
  data,
  columns,
  charts,
  filterKey,
  filterLabel,
  forceView
}: QuadroSectionProps) {
  const [activeTab, setActiveTab] = useState<'tabela' | 'graficos'>('tabela');
  const currentView = forceView || activeTab;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPais, setSelectedPais] = useState('Todos');
  const [selectedFilter, setSelectedFilter] = useState('Todos');

  // Derive unique options
  const paisesOptions = useMemo(() => {
    return ['Todos', ...Array.from(new Set(data.map(d => d.pais))).filter(Boolean)];
  }, [data]);

  const specificFilterOptions = useMemo(() => {
    if (!filterKey) return ['Todos'];
    return ['Todos', ...Array.from(new Set(data.map(d => d[filterKey]))).filter(Boolean)];
  }, [data, filterKey]);

  // Apply filters
  const filteredData = useMemo(() => {
    return data.filter(item => {
      // 1. Search term (across all string values)
      const matchesSearch = searchTerm === '' || Object.values(item).some(
        val => String(val).toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      // 2. Pais filter
      const matchesPais = selectedPais === 'Todos' || item.pais === selectedPais;
      
      // 3. Specific filter
      const matchesSpecific = !filterKey || selectedFilter === 'Todos' || item[filterKey] === selectedFilter;

      return matchesSearch && matchesPais && matchesSpecific;
    });
  }, [data, searchTerm, selectedPais, selectedFilter, filterKey]);

  return (
    <section id={id} className="scroll-mt-32 mb-16">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full">
            Quadro {numero}
          </span>
          <h2 className="text-2xl font-bold tracking-tight">{titulo}</h2>
        </div>
        <p className="text-gray-600 max-w-4xl">{descricao}</p>
      </div>

      {!forceView && (
      <div className="bg-white border border-gray-200 p-1 rounded-xl shadow-sm mb-6 inline-flex">
        <button
          onClick={() => setActiveTab('tabela')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentView === 'tabela' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <TableIcon className="w-4 h-4" />
          Tabelas
        </button>
        {charts.length > 0 && (
          <button
            onClick={() => setActiveTab('graficos')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentView === 'graficos' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            Gráficos
          </button>
        )}
      </div>
      )}

      {/* Filters Area */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:w-auto md:flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Buscar termo, referência ou valor..." 
            className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-white">
            <MapPin className="h-4 w-4 text-gray-500" />
            <select 
              className="bg-transparent text-sm focus:outline-none appearance-none pr-4 cursor-pointer font-medium"
              value={selectedPais}
              onChange={(e) => setSelectedPais(e.target.value)}
            >
              {paisesOptions.map((p: any) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          {filterKey && (
            <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-white">
              <Filter className="h-4 w-4 text-gray-500" />
              <select 
                className="bg-transparent text-sm focus:outline-none appearance-none pr-4 max-w-[200px] truncate cursor-pointer font-medium"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                title={filterLabel}
              >
                {specificFilterOptions.map((opt: any) => (
                  <option key={opt} value={opt}>
                    {opt === 'Todos' ? `Todos os ${filterLabel}s` : opt}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {currentView === 'tabela' ? (
          <DataTable data={filteredData} columns={columns} />
        ) : (
          <div className={`grid grid-cols-1 ${charts.length > 1 ? 'lg:grid-cols-2' : ''} gap-6`}>
            {charts.map((chart) => (
              <div key={chart.key}>
                {chart.render(filteredData)}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
