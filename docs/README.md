# Documentação Técnica Científica
# Sistema de Visualização para Revisão Sistemática em Aquicultura Circular

---

**Título do Software:** Aquicultura Circular Dashboard  
**Tipo:** Sistema de Informação Científica / Aplicação Web Analítica  
**Versão:** 1.0  
**Autor:** João Victor Póvoa França  
**Ano de Desenvolvimento:** 2025–2026  
**Linguagens:** TypeScript, Python  
**Framework:** Next.js 16 / React 19  
**Finalidade do Documento:** Documentação Técnica para Registro de Software — INPI  

---

## Sumário

1. [Introdução e Justificativa Científica](#1-introdução-e-justificativa-científica)
2. [Revisão Sistemática de Literatura como Fonte de Dados](#2-revisão-sistemática-de-literatura-como-fonte-de-dados)
3. [Arquitetura Detalhada do Sistema](#3-arquitetura-detalhada-do-sistema)
4. [Motor de Processamento Python — Análise Técnica Completa](#4-motor-de-processamento-python--análise-técnica-completa)
5. [Aplicação Web — Análise Técnica Completa](#5-aplicação-web--análise-técnica-completa)
6. [Componentes de Visualização](#6-componentes-de-visualização)
7. [Estrutura de Dados](#7-estrutura-de-dados)
8. [Tecnologias Utilizadas — Especificação Completa](#8-tecnologias-utilizadas--especificação-completa)
9. [Fluxo de Execução Completo](#9-fluxo-de-execução-completo)
10. [Requisitos e Instruções de Implantação](#10-requisitos-e-instruções-de-implantação)
11. [Inovação Tecnológica e Contribuição Original](#11-inovação-tecnológica-e-contribuição-original)
12. [Referências Técnicas](#12-referências-técnicas)

---

## 1. Introdução e Justificativa Científica

### 1.1 Contexto do Problema

A aquicultura mundial atravessa uma fase de expansão acelerada. De acordo com a Organização das Nações Unidas para Alimentação e Agricultura (FAO, 2022), a produção aquícola global ultrapassou 92 milhões de toneladas em 2020, com o setor projetado para atender mais de 60% da demanda proteica humana até 2050. No Brasil, a aquicultura representa um dos setores agropecuários de maior potencial de crescimento, com destaque para a tilápia (*Oreochromis niloticus*), o camarão marinho (*Litopenaeus vannamei*) e diversas espécies de peixes nativos.

Paralelamente ao crescimento produtivo, os sistemas intensivos e superintensivos de aquicultura geram **efluentes complexos** contendo:

- **Matéria orgânica** (DBO, DQO, TOC) proveniente da ração não consumida e da excreção metabólica
- **Nutrientes** (nitrogênio nas formas de amônia, nitrito e nitrato; fósforo como fosfato e ortofosfato)
- **Sólidos suspensos** e lodo sedimentado
- **Micropoluentes** incluindo antibióticos, hormônios, metais pesados (cádmio, chumbo, arsênio, ferro, cobre)
- **Patógenos** e genes de resistência a antimicrobianos (AMR)

O gerenciamento inadequado desses efluentes representa risco ambiental significativo para ecossistemas aquáticos receptores, incluindo eutrofização, depleção de oxigênio dissolvido e perturbação de comunidades biológicas.

A **Economia Circular** emerge como paradigma alternativo ao modelo linear de produção (produzir → consumir → descartar), propondo o fechamento dos ciclos de materiais e energia. Na aquicultura, isso se manifesta em tecnologias como:

| Tecnologia | Entrada | Saída |
|-----------|---------|-------|
| Digestão Anaeróbia | Lodo orgânico | Biogás/Biometano + Biofertilizante |
| Bioconversão BSF | Lodo + matéria orgânica | Farinha proteica + Adubo |
| Struvita (MAP) | Efluente rico em P | Fertilizante mineral |
| Sistemas IMTA | Efluente piscícola | Biomassa de algas/mariscos |
| Microalgas | Efluente rico em N e P | Biomassa, pigmentos, ômega-3 |

### 1.2 Lacuna Científica e Oportunidade Tecnológica

A produção científica sobre circularidade na aquicultura é extensa, porém **fragmentada** em centenas de publicações em múltiplos idiomas, bases de dados e especialidades (engenharia ambiental, nutrição animal, biotecnologia, economia). A extração, consolidação e comparação desses dados de forma sistemática e visualmente acessível representa uma necessidade não atendida por ferramentas genéricas.

O **Aquicultura Circular Dashboard** foi concebido especificamente para preencher essa lacuna, oferecendo:

1. Uma base de dados estruturada oriunda de Revisão Sistemática de Literatura (RSL)
2. Um motor computacional de extração de métricas quantitativas de textos científicos
3. Uma interface analítica interativa com múltiplos tipos de visualização científica
4. Modelos matemáticos de análise de balanço de massa e circularidade

---

## 2. Revisão Sistemática de Literatura como Fonte de Dados

### 2.1 Protocolo Metodológico

A construção da base de dados seguiu o protocolo **PRISMA** (Preferred Reporting Items for Systematic Reviews and Meta-Analyses), amplamente adotado em revisões sistemáticas biomédicas e ambientais.

**Perguntas de Pesquisa Estruturadas (Quadros):**

| Quadro | Pergunta de Pesquisa | Variáveis Capturadas |
|--------|---------------------|---------------------|
| Q1 | Caracterização físico-química dos efluentes | Autoria, sistema, espécie, país, DBO/DQO/TOC, nutrientes, íons |
| Q2 | Variáveis zootécnicas, LCA e isótopos | Desempenho produtivo, pegada ambiental, perfil nutricional |
| Q3 | Tecnologias de tratamento e valorização | Método, eficiência de remoção, processo operacional |
| Q4 | Coprodutos gerados | Tipo de coproduto, matéria-prima, aplicação final |
| Q5 | Indicadores de qualidade da água | Físico-químico, nutrientes, micropoluentes, microbiologia |
| Q6 | Efeitos produtivos e econômicos | Rentabilidade, manejo, valoração de mercado |
| Q7 | Barreiras e desafios | Barreiras técnicas, econômicas, sanitárias, AMR |
| Q8 | Lacunas de pesquisa | Tecnologias emergentes, oportunidades de inovação |
| Q9 | Integração com outras produções | Simbiose industrial, fertirrigação, IAAS |

### 2.2 Formato da Base de Dados Bruta

O arquivo fonte é um CSV (Comma-Separated Values) derivado de planilha Excel com as seguintes colunas primárias:

```
Título do Trabalho | Autoria (Ano) | País | Sistema de Cultivo | 
Espécie Principal | Fonte do Resíduo | Tipo de Dejeto | 
Matéria Orgânica e Carbono (DBO, DQO, TOC) | 
Nutrientes Detalhados (N, P e compostos) | 
Íons, Metais e Poluentes | Valorização / Tecnologia Aplicada
```

### 2.3 Referências Bibliográficas Representativas Incluídas

A base inclui artigos de referência como:

- **Belghit et al. (2024)** — Noruega — Bioconversão de lodo de salmão em RAS via *Black Soldier Fly*
- **Silva et al. (2024)** — Portugal — Fotodegradação de antibióticos em viveiros via TiO₂
- **Cardoso et al. (2024)** — Brasil — Análise zootécnica de RAS com *Pimelodus maculatus*
- **Salgado-Caxito et al. (2022)** — Chile — Genes de resistência antimicrobiana (AMR) em aquicultura de salmão
- **O'Neill et al. (2022)** — Irlanda — Lacunas de automação e biotecnologia
- **Kimera et al. (2024)** — Egito — Integração aquícola-agrícola (IAAS) com bagre
- **Lu et al. (2024)** — China — Caracterização de efluentes brutos de aquicultura
- **Usman et al. (2022)** — Malásia — Extração de colágeno/gelatina de carcaças de tilápia

---

## 3. Arquitetura Detalhada do Sistema

### 3.1 Visão Geral

O sistema é composto por duas camadas funcionais desacopladas que se comunicam exclusivamente via arquivos JSON:

```
╔══════════════════════════════════════════════════════════════════════╗
║                   CAMADA 1: PROCESSAMENTO CIENTÍFICO                 ║
║                                                                      ║
║   data.csv  ──►  process_data.py  ──►  advanced_data.json           ║
║   (Dados RSL)    (Motor Python)        circularity_data.json        ║
║                                                                      ║
║   Responsabilidade: NLP, extração de métricas, modelagem matemática ║
╚══════════════════════════════════════════════════════════════════════╝
                              │ JSON via public/
                              ▼
╔══════════════════════════════════════════════════════════════════════╗
║                   CAMADA 2: APRESENTAÇÃO INTERATIVA                  ║
║                                                                      ║
║   Next.js App Router ──► useDashboardData() ──► React State         ║
║                             (fetch async)        (useState/useMemo) ║
║         │                                                            ║
║         ├── DynamicChart (Recharts)    ← Exploratório               ║
║         ├── ChemicalConcentrationChart ← Métricas extraídas Python  ║
║         ├── CircularitySankey (Plotly) ← Fluxo circular             ║
║         ├── SustainabilityRadar (Plotly)← Comparativo por sistema   ║
║         ├── DangerZoneHeatmap (Plotly) ← Risco ambiental            ║
║         └── QuadroSection + DataTable ← Base de dados RSL           ║
║                                                                      ║
║   Responsabilidade: Visualização, interatividade, filtragem         ║
╚══════════════════════════════════════════════════════════════════════╝
```

### 3.2 Árvore de Arquivos Completa

```
aquicultura-circular/
│
├── app/                              # Next.js App Router (Camada de Apresentação)
│   ├── layout.tsx                    # Layout raiz — metadados, fontes tipográficas
│   ├── page.tsx                      # Componente principal (631 linhas)
│   └── globals.css                   # Reset e estilos globais TailwindCSS
│
├── components/                       # Componentes React reutilizáveis
│   ├── charts/
│   │   ├── Charts.tsx                # DynamicChart + ChemicalConcentrationChart
│   │   └── PlotlyCharts.tsx          # CircularitySankey + SustainabilityRadar + DangerZoneHeatmap
│   └── ui/
│       ├── QuadroSection.tsx         # Seção de quadro completa com filtros
│       └── DataTable.tsx             # Tabela de dados genérica e reutilizável
│
├── data/                             # Dados estáticos codificados
│   └── quadros.ts                    # Arrays TypeScript para Quadros Q2–Q9
│
├── hooks/                            # React Custom Hooks
│   └── useDashboardData.ts           # Gerencia fetch e estado dos JSONs
│
├── scripts/                          # Motor de processamento Python
│   ├── process_data.py               # Script principal de ETL e modelagem
│   └── read_docx.py                  # Utilitário auxiliar de leitura DOCX
│
├── docs/                             # Documentação científica e técnica
│   ├── README.md                     # Este documento
│   ├── documentacao_tecnica.docx     # Versão Word para submissão INPI
│   ├── INTRODUÇÃO.docx               # Texto introdutório da pesquisa
│   ├── intro_text.txt                # Texto introdutório (formato TXT)
│   └── Tabelas Aquicultura (...).csv # Planilha fonte da RSL
│
├── public/                           # Assets estáticos (servidos pelo Next.js)
│   ├── data.csv                      # CSV da RSL (fonte primária)
│   ├── advanced_data.json            # Dados processados (gerado pelo Python)
│   └── circularity_data.json         # Modelos de circularidade (gerado pelo Python)
│
├── package.json                      # Dependências Node.js
├── tsconfig.json                     # Configuração TypeScript
├── next.config.ts                    # Configuração Next.js
└── eslint.config.mjs                 # Configuração ESLint
```

### 3.3 Padrões de Design Adotados

| Padrão | Localização | Descrição |
|--------|------------|-----------|
| **Custom Hook** | `hooks/useDashboardData.ts` | Encapsula lógica de fetch e estado dos dados |
| **Compound Component** | `QuadroSection.tsx` | Composição de filtros + tabela + gráficos |
| **Polymorphic Component** | `DynamicChart` em `Charts.tsx` | Renderiza diferentes tipos de gráfico via prop |
| **Derived State** | `page.tsx` (múltiplos `useMemo`) | Estado derivado memoizado para performance |
| **Lazy Loading** | `PlotlyCharts.tsx` | `next/dynamic` para carregamento sob demanda |

---

## 4. Motor de Processamento Python — Análise Técnica Completa

### 4.1 Visão Geral do Script `process_data.py`

O script Python implementa um pipeline de **ETL** (Extract, Transform, Load) especializado para dados científicos de aquicultura. Abaixo encontra-se a análise técnica completa de cada função:

### 4.2 Função `parse_concentration(text: str) → dict | None`

**Propósito:** Extração de valores numéricos de concentração química a partir de texto livre científico.

**Implementação:**
```python
def parse_concentration(text):
    if not text:
        return None
    text = text.replace(',', '.')  # Normalização de separador decimal BR → EN
    
    # Padrão 1: Faixas (ex: "150 a 400 mg/L", "2.5–15 mg/L")
    matches = re.findall(
        r'(\d+(?:\.\d+)?)\s*(?:a|-|–)\s*(\d+(?:\.\d+)?)\s*(mg/L|g/L|g/reator|µg/L)', 
        text
    )
    if matches:
        return {"min": float(matches[0][0]), "max": float(matches[0][1]), "unit": matches[0][2]}
    
    # Padrão 2: Valor único (ex: "350 mg/L")
    single_matches = re.findall(r'(\d+(?:\.\d+)?)\s*(mg/L|g/L|g/reator|µg/L)', text)
    if single_matches:
        return {"min": float(single_matches[0][0]), "max": float(single_matches[0][0]), "unit": single_matches[0][1]}
    
    return None
```

**Unidades Suportadas:** `mg/L`, `g/L`, `g/reator`, `µg/L`

**Exemplos de Extração:**
| Texto de Entrada | Resultado |
|-----------------|-----------|
| `"DBO: 150 a 400 mg/L"` | `{"min": 150.0, "max": 400.0, "unit": "mg/L"}` |
| `"Amônia de 2,5–15 mg/L"` | `{"min": 2.5, "max": 15.0, "unit": "mg/L"}` |
| `"DQO 350 mg/L"` | `{"min": 350.0, "max": 350.0, "unit": "mg/L"}` |

### 4.3 Função `extract_chemical_metrics(row: dict) → dict`

**Propósito:** Extração multi-composto de métricas químicas de uma linha do CSV.

```python
def extract_chemical_metrics(row):
    combined_text = f"{row.get('Matéria Orgânica...')} | {row.get('Nutrientes...')} | {row.get('Íons...')}"
    metrics = {}
    terms = {
        "DBO":     [r'DBO', r'DBO5'],
        "DQO":     [r'DQO'],
        "Nitrato": [r'Nitrato', r'NO3'],
        "Amônia":  [r'Amônia', r'Amônio', r'TAN'],
        "Fosfato": [r'Fosfato', r'PO4', r'Ortofosfato'],
        "Sulfato": [r'Sulfato', r'SO4']
    }
    for term_name, patterns in terms.items():
        for pattern in patterns:
            match = re.search(f"{pattern}[^;\\|]*", combined_text, re.IGNORECASE)
            if match:
                conc = parse_concentration(match.group(0))
                if conc:
                    metrics[term_name] = conc
                    break
    return metrics
```

**Lógica:** Para cada composto, itera pelos padrões de regex em ordem de prioridade. Ao encontrar correspondência, extrai o contexto textual e delega para `parse_concentration`.

### 4.4 Funções de Classificação Semântica

Três funções implementam classificação por mapeamento de palavras-chave:

```python
def categorize_system(sistema: str) → str:
    """Classifica sistema de cultivo em 5 categorias."""
    s = sistema.lower()
    if 'ras' in s:                          return 'RAS'
    if 'salina' in s or 'salobra' in s:     return 'Aquicultura Salina/Salobra'
    if 'viveiros' in s or 'cercados' in s:  return 'Viveiros'
    if 'imta' in s:                          return 'IMTA'
    return 'Outros Sistemas'

def categorize_source(fonte: str) → str:
    """Classifica fonte do resíduo em 4 categorias."""
    f = fonte.lower()
    if 'lodo' in f or 'sedimento' in f or 'fundo' in f:     return 'Lodo / Sedimentos'
    if 'efluente' in f or 'água' in f:                       return 'Efluentes Líquidos'
    if 'backwash' in f or 'retrolavagem' in f:               return 'Concentrado / Retrolavagem'
    return 'Outros'

def map_circular_potential(text: str) → str:
    """Identifica potencial de circularidade no texto completo."""
    t = text.lower()
    if 'biometano' in t or 'biogás' in t:           return 'Biometano / Energia'
    if 'proteína' in t or 'ração' in t or 'bsf' in t: return 'Ração Animal / Proteína'
    if 'nutrientes' in t or 'adubo' in t:            return 'Recuperação de Nutrientes'
    if 'microalgas' in t or 'biomassa' in t:         return 'Biomassa de Microalgas'
    if 'desnitrificação' in t or 'remoção' in t:     return 'Tratamento / Remoção de N'
    return 'Descarte / Reuso Não Especificado'
```

### 4.5 Função `calculate_radar_metrics(data: list) → dict`

**Propósito:** Calcula valores normalizados (escala 0–100) de concentração média por sistema de cultivo para o gráfico radar.

**Algoritmo:**
1. Agrupa concentrações máximas por `(sistema, composto)`
2. Calcula média das concentrações máximas para cada grupo
3. Encontra o máximo global de cada composto (normalizador)
4. Normaliza cada valor: `norm = (valor / global_max) × 100`

```python
def calculate_radar_metrics(data):
    sys_metrics = defaultdict(lambda: defaultdict(list))
    for d in data:
        sys = d['sys_cat']
        for k, v in d['extractedMetrics'].items():
            if v['unit'] == 'mg/L':  # Unifica unidades
                sys_metrics[sys][k].append(v['max'])
    
    chemicals = ["DQO", "DBO", "Nitrato", "Amônia", "Sulfato", "Fosfato"]
    global_max = {c: 0 for c in chemicals}
    
    # 1ª passagem: encontrar máximos globais
    for sys, metrics in sys_metrics.items():
        for c in chemicals:
            if c in metrics and metrics[c]:
                avg_val = sum(metrics[c]) / len(metrics[c])
                if avg_val > global_max[c]: global_max[c] = avg_val
    
    # 2ª passagem: normalizar
    radar_data = {}
    for sys, metrics in sys_metrics.items():
        if sys == 'Outros Sistemas': continue
        sys_data = []
        for c in chemicals:
            val = sum(metrics[c]) / len(metrics[c]) if c in metrics and metrics[c] else 0
            norm_val = (val / global_max[c] * 100) if global_max[c] > 0 else 0
            sys_data.append({"subject": c, "A": round(norm_val, 2), "raw": round(val, 2)})
        radar_data[sys] = sys_data
    return radar_data
```

### 4.6 Função `calculate_heatmap_data(data: list) → dict`

**Propósito:** Constrói a matriz de dados para o heatmap de risco ambiental.

**Saída:** Estrutura Plotly-compatível com listas `x` (sistemas), `y` (compostos) e `z` (matriz de valores máximos em mg/L).

```python
def calculate_heatmap_data(data):
    sys_chem_max = defaultdict(lambda: defaultdict(float))
    chemicals = ["DQO", "DBO", "Nitrato", "Amônia", "Sulfato", "Fosfato"]
    
    for d in data:
        sys = d['sys_cat']
        if sys == 'Outros Sistemas': continue
        for c in chemicals:
            if c in d['extractedMetrics']:
                val = d['extractedMetrics'][c]['max']
                if d['extractedMetrics'][c]['unit'] == 'mg/L':
                    sys_chem_max[sys][c] = max(sys_chem_max[sys][c], val)
    
    x_data = list(systems)
    z_data = [[sys_chem_max[s][c] for s in x_data] for c in chemicals]
    return {"x": x_data, "y": chemicals, "z": z_data}
```

### 4.7 Função `calculate_sankey_data(data: list) → dict`

**Propósito:** Constrói o grafo direcionado para o diagrama de Sankey de circularidade.

**Algoritmo de Construção do Grafo:**
1. Mapeia cada entidade única (sistema, fonte, potencial) para um índice inteiro de nó
2. Para cada artigo, cria duas arestas: Sistema→Fonte e Fonte→Potencial
3. Agrega arestas duplicadas somando seus valores (contagem de artigos)

```python
def calculate_sankey_data(data):
    nodes_map = {}
    nodes_list = []
    
    def get_node_id(name):
        if name not in nodes_map:
            nodes_map[name] = len(nodes_list)
            nodes_list.append(name)
        return nodes_map[name]
    
    links_counts = defaultdict(int)
    for d in data:
        sys_id = get_node_id(d['sys_cat'])
        src_id = get_node_id(d['src_cat'])
        pot_id = get_node_id(d['pot_cat'])
        links_counts[(sys_id, src_id)] += 1  # Fluxo: Sistema → Fonte
        links_counts[(src_id, pot_id)] += 1  # Fluxo: Fonte → Potencial
    
    sources, targets, values = zip(*[(s, t, v) for (s, t), v in links_counts.items()])
    return {"nodes": nodes_list, "sources": list(sources), 
            "targets": list(targets), "values": list(values)}
```

---

## 5. Aplicação Web — Análise Técnica Completa

### 5.1 Componente Principal `page.tsx`

O componente `Dashboard` (631 linhas) é o orquestrador da aplicação, responsável por:

**Gerenciamento de Estado:**
```typescript
// Estado de navegação
const [activeQuadro, setActiveQuadro] = useState<number>(1);
const [globalView, setGlobalView] = useState<'tabelas' | 'graficos'>('tabelas');

// Estado de filtros
const [searchTerm, setSearchTerm] = useState("");
const [selectedPais, setSelectedPais] = useState("Todos");
const [selectedSistema, setSelectedSistema] = useState("Todos");
```

**Filtragem Reativa:**
```typescript
const filteredData = useMemo(() => {
  return data.filter(item => {
    const matchSearch = item.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        item.autoria.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPais = selectedPais === "Todos" || item.pais === selectedPais;
    const matchSistema = selectedSistema === "Todos" || item.sistema === selectedSistema;
    return matchSearch && matchPais && matchSistema;
  });
}, [data, searchTerm, selectedPais, selectedSistema]);
```

**KPIs Derivados:**
```typescript
const totalArticles = filteredData.length;
const uniqueCountries = new Set(filteredData.map(d => d.pais)).size;
const uniqueSpecies = new Set(filteredData.map(d => d.especie)).size;
```

**Preparação de Dados para Gráficos (Memoizados):**
```typescript
// Frequência de Métricas Químicas — detecção por palavras-chave nos textos
const chemicalMetricsData = useMemo(() => {
  const metrics: Record<string, number> = {
    "DBO": 0, "DQO": 0, "TOC": 0, "Nitrato/Nitrito": 0, 
    "Amônia/Amônio": 0, "Fosfato": 0, "Sulfato": 0, "Metais/Íons": 0
  };
  filteredData.forEach(item => {
    const combinedText = `${item.fisicoQuimicos||''} ${item.materiaOrganicaText||''} 
                          ${item.nutrientesText||''} ${item.ionsText||''}`.toLowerCase();
    if (combinedText.includes("dbo")) metrics["DBO"]++;
    if (combinedText.includes("dqo")) metrics["DQO"]++;
    // ... demais compostos
  });
  return Object.entries(metrics).map(([name, value]) => ({name, value}))
               .sort((a, b) => b.value - a.value);
}, [filteredData]);
```

### 5.2 Hook Customizado `useDashboardData.ts`

```typescript
export interface ArticleData {
  autoria: string;
  titulo: string;
  pais: string;
  sistema: string;
  sys_cat: string;       // Categoria semântica do sistema
  src_cat: string;       // Categoria semântica da fonte
  pot_cat: string;       // Potencial de circularidade
  especie: string;
  fonteResiduo: string;
  tipoDejeto: string;
  materiaOrganicaText: string;
  nutrientesText: string;
  ionsText: string;
  extractedMetrics: Record<string, { min: number, max: number, unit: string }>;
  [key: string]: any;    // Índice genérico para quadros adicionais
}

export function useDashboardData() {
  const [data, setData] = useState<ArticleData[]>([]);
  const [circularityData, setCircularityData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch paralelo dos dois JSONs
        const [responseData, responseCircularity] = await Promise.all([
          fetch("/advanced_data.json"),
          fetch("/circularity_data.json")
        ]);
        setData(await responseData.json());
        setCircularityData(await responseCircularity.json());
      } catch (error) {
        console.error("Error loading JSON:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { data, circularityData, loading };
}
```

### 5.3 Componente `QuadroSection.tsx`

Componente reutilizável que encapsula a lógica completa de exibição de cada quadro da RSL:

```typescript
interface QuadroSectionProps {
  id: string;               // ID HTML para scroll navigation
  numero: number;           // Número do quadro (1–9)
  titulo: string;           // Título descritivo
  descricao: string;        // Descrição científica
  data: any[];              // Array de linhas do quadro
  columns: ColumnDef[];     // Definição de colunas da tabela
  charts: ChartDef[];       // Definição de gráficos associados
  filterKey?: string;       // Campo para filtro específico do quadro
  filterLabel?: string;     // Rótulo do filtro
  forceView?: 'tabela' | 'graficos'; // Modo forçado pelo controle global
}
```

**Lógica de Filtragem Interna:**
```typescript
const filteredData = useMemo(() => {
  return data.filter(item => {
    const matchesSearch = searchTerm === '' || Object.values(item).some(
      val => String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
    const matchesPais = selectedPais === 'Todos' || item.pais === selectedPais;
    const matchesSpecific = !filterKey || selectedFilter === 'Todos' || 
                            item[filterKey] === selectedFilter;
    return matchesSearch && matchesPais && matchesSpecific;
  });
}, [data, searchTerm, selectedPais, selectedFilter, filterKey]);
```

### 5.4 Componente `DataTable.tsx`

Tabela genérica e tipada que aceita definição de colunas com renderização customizada:

```typescript
export interface ColumnDef {
  key: string;
  label: string;
  minWidth?: string;
  render?: (row: any) => React.ReactNode;  // Renderizador customizado por coluna
}
```

---

## 6. Componentes de Visualização

### 6.1 `DynamicChart` — Gráfico Polimórfico (Recharts)

**Localização:** `components/charts/Charts.tsx`  
**Biblioteca:** Recharts 3.8.1

Componente wrapper que renderiza condicionalmente um dos quatro tipos de gráfico baseado no estado `type`:

```typescript
type ChartType = 'bar' | 'pie' | 'line' | 'radar';

interface DynamicChartProps {
  title: string;
  subtitle: string;
  data: { name: string; value: number }[];
  allowedTypes?: ChartType[];
  icon: LucideIcon;
  titleFormat?: (name: string) => string;
  descFormat?: (value: number) => React.ReactNode;
  horizontal?: boolean;   // Para barras horizontais
}
```

**Paleta de Cores Utilizadas:**
```typescript
const COLORS = [
  "#3b82f6",  // Azul
  "#10b981",  // Esmeralda
  "#f59e0b",  // Âmbar
  "#ef4444",  // Vermelho
  "#8b5cf6",  // Violeta
  "#ec4899",  // Rosa
  "#06b6d4",  // Ciano
  "#14b8a6",  // Teal
  "#f43f5e"   // Rosa-vermelho
];
```

### 6.2 `ChemicalConcentrationChart` — Mapa de Calor de Bolhas

**Dados de entrada:** `extractedMetrics` do `advanced_data.json` (gerado pelo motor Python)

**Modo Geral (Bubble Scatter):**
- Eixo X: Primeiro autor do artigo (categórico)
- Eixo Y: Composto químico (categórico)
- ZAxis (tamanho da bolha): `(valor.max / globalMax) × 800` — normalizado para o range `[50, 600]`

**Modo por Métrica (BarChart):**
- Dados filtrados apenas para o composto selecionado
- Ordenados decrescentemente por concentração máxima
- Eixo Y rotulado com a unidade do composto

### 6.3 `CircularitySankey` — Diagrama de Fluxo (Plotly)

**Tipo Plotly:** `sankey`  
**Dados:** `circularity_data.json → sankey`

```typescript
data={[{
  type: "sankey",
  orientation: "h",
  node: {
    pad: 15,
    thickness: 20,
    line: { color: "black", width: 0.5 },
    label: data.nodes,
    color: data.nodes.map(() => "#8b5cf6")  // Violeta uniforme
  },
  link: {
    source: data.sources,
    target: data.targets,
    value: data.values,
    color: "rgba(139, 92, 246, 0.2)"  // Violeta semi-transparente
  }
}]}
```

**Interpretação:** Cada nó é uma entidade (sistema, fonte ou potencial de uso). Cada fluxo representa o número de artigos que documentam aquela rota de circularidade.

### 6.4 `SustainabilityRadar` — Radar Polar Comparativo (Plotly)

**Tipo Plotly:** `scatterpolar` (múltiplos traços sobrepostos)  
**Dados:** `circularity_data.json → radar`

```typescript
const traces = Object.keys(data).map((sys) => ({
  type: 'scatterpolar',
  r: sysData.map((d: any) => d.A),       // Valor normalizado 0–100
  theta: sysData.map((d: any) => d.subject), // Nome do eixo (composto)
  fill: 'toself',
  name: sys,
  opacity: 0.6
}));

layout={{
  polar: {
    radialaxis: { visible: true, range: [0, 100], showticklabels: false }
  },
  showlegend: true,
  legend: { orientation: "h", y: -0.1 }
}}
```

### 6.5 `DangerZoneHeatmap` — Matriz de Risco (Plotly)

**Tipo Plotly:** `heatmap`  
**Colorscale:** `YlOrRd` (Amarelo → Laranja → Vermelho)  
**Dados:** `circularity_data.json → heatmap`

```typescript
data={[{
  z: data.z,           // Matriz [compostos × sistemas] de concentrações máximas
  x: data.x,           // Sistemas de cultivo (colunas)
  y: data.y,           // Compostos químicos (linhas)
  type: 'heatmap',
  hoverongaps: false,
  colorscale: 'YlOrRd'
}]}
```

**Interpretação:** Áreas vermelhas indicam os maiores picos de concentração reportados na literatura, cruzando o sistema de cultivo com o composto específico. Útil para identificar as combinações de maior risco ambiental.

---

## 7. Estrutura de Dados

### 7.1 Interface TypeScript `ArticleData`

```typescript
interface ArticleData {
  // Metadados bibliográficos
  autoria: string;       // "Autor et al. (Ano)"
  titulo: string;        // Título completo do artigo
  pais: string;          // País de origem do estudo
  
  // Dados aquícolas
  sistema: string;       // Sistema de cultivo (texto original)
  especie: string;       // Espécie principal estudada
  fonteResiduo: string;  // Descrição da fonte do resíduo
  tipoDejeto: string;    // Tipo de dejeto
  
  // Categorias semânticas (geradas pelo Python)
  sys_cat: string;       // "RAS" | "Viveiros" | "IMTA" | "Aquicultura Salina/Salobra" | "Outros Sistemas"
  src_cat: string;       // "Lodo / Sedimentos" | "Efluentes Líquidos" | "Concentrado / Retrolavagem" | "Outros"
  pot_cat: string;       // "Biometano / Energia" | "Ração Animal / Proteína" | "Recuperação de Nutrientes" | ...
  
  // Textos brutos para análise frontend
  materiaOrganicaText: string;  // Campo DBO/DQO/TOC do CSV
  nutrientesText: string;       // Campo N, P e compostos do CSV
  ionsText: string;             // Campo íons e metais do CSV
  
  // Métricas numéricas extraídas (NLP Python)
  extractedMetrics: {
    [composto: string]: {
      min: number;    // Concentração mínima reportada
      max: number;    // Concentração máxima reportada
      unit: string;   // Unidade ("mg/L" | "g/L" | "g/reator" | "µg/L")
    }
  };
}
```

### 7.2 Estrutura `CircularityData`

```typescript
interface CircularityData {
  sankey: {
    nodes: string[];    // Lista de entidades únicas (sistema | fonte | potencial)
    sources: number[];  // Índices de nós de origem das arestas
    targets: number[];  // Índices de nós de destino das arestas
    values: number[];   // Contagem de artigos por aresta (peso do fluxo)
  };
  
  radar: {
    [sistema: string]: Array<{
      subject: string;  // Nome do composto ("DQO" | "DBO" | ...)
      A: number;        // Valor normalizado 0–100
      raw: number;      // Valor médio bruto em mg/L
    }>
  };
  
  heatmap: {
    x: string[];          // Sistemas de cultivo
    y: string[];          // Compostos químicos
    z: number[][];        // Matriz [compostos][sistemas] de concentrações máximas
  };
}
```

### 7.3 Dados Estáticos dos Quadros Q2–Q9 (`data/quadros.ts`)

Os quadros Q2 a Q9 contêm dados estruturados como arrays TypeScript de objetos, com referências a estudos reais da RSL. Exemplo do Quadro 4 (Coprodutos):

```typescript
export const quadro4Data = [
  {
    referencia: "Belghit et al. (2024)",
    coproduto: "Farinha de Inseto (BSF)",
    tecnologia: "Bioconversão Entomológica",
    materiaPrima: "Lodo de Salmão",
    pais: "Noruega",
    aplicacao: "Ração Animal",
    eficiencia: "Redução de 60% do volume do lodo",
    seguranca: "Bioacumulação de Cádmio detectada"
  },
  // ...
];
```

---

## 8. Tecnologias Utilizadas — Especificação Completa

### 8.1 Stack Frontend

#### Next.js 16.2.5
- **Tipo:** Framework React full-stack
- **Uso no sistema:** App Router, SSR, otimização de assets, carregamento dinâmico (`next/dynamic`)
- **Recurso chave:** `dynamic()` com `{ ssr: false }` para Plotly (biblioteca que depende de `window`)

#### React 19.2.4
- **Tipo:** Biblioteca de UI declarativa
- **Uso no sistema:** Componentização, gerenciamento de estado local (`useState`), memoização (`useMemo`), efeitos colaterais (`useEffect`)
- **Recursos utilizados:** Hooks, Fragments, Context implícito via props

#### TypeScript ^5
- **Tipo:** Superset tipado de JavaScript
- **Uso no sistema:** Interfaces de dados (`ArticleData`, `ColumnDef`, `ChartDef`), tipagem de props de componentes, type guards

#### TailwindCSS ^4
- **Tipo:** Framework CSS utilitário
- **Uso no sistema:** Design system completo via classes utilitárias — layout, tipografia, cores, bordas, sombras, animações (`animate-in`, `fade-in`, `slide-in-from-bottom`)

#### Recharts ^3.8.1
- **Tipo:** Biblioteca de gráficos React baseada em SVG
- **Componentes utilizados:**
  - `BarChart`, `Bar` — gráficos de barras (horizontal e vertical)
  - `LineChart`, `Line` — gráficos de linha
  - `PieChart`, `Pie`, `Cell` — gráficos de pizza/rosca (donut)
  - `RadarChart`, `Radar`, `PolarGrid`, `PolarAngleAxis`, `PolarRadiusAxis` — gráficos radar
  - `ScatterChart`, `Scatter`, `ZAxis` — mapa de calor de bolhas
  - `ResponsiveContainer` — responsividade automática
  - `Tooltip`, `Legend`, `XAxis`, `YAxis`, `CartesianGrid` — elementos de apoio

#### Plotly.js ^3.5.1 + react-plotly.js ^2.6.0
- **Tipo:** Biblioteca de visualização científica interativa
- **Componentes utilizados:**
  - `sankey` — diagrama de fluxo Sankey
  - `scatterpolar` — gráfico radar polar
  - `heatmap` com colorscale `YlOrRd` — mapa de calor
- **Carregamento:** Via `next/dynamic` com `{ ssr: false }` para evitar erro de `window is not defined`

#### lucide-react ^1.14.0
- **Tipo:** Biblioteca de ícones SVG
- **Ícones utilizados:** `Activity`, `BarChart2`, `Beaker`, `Droplet`, `ExternalLink`, `FileText`, `Filter`, `Fish`, `Globe`, `Map`, `Search`, `TableIcon`, `MapPin`, `Database`, `Layers`

#### papaparse ^5.5.3
- **Tipo:** Parser CSV para JavaScript
- **Uso no sistema:** Disponível como dependência para parsing de CSV no frontend (utilizado indiretamente)

### 8.2 Stack Backend / Processamento

#### Python 3.x
- **Tipo:** Linguagem de programação de propósito geral
- **Módulos padrão utilizados:**
  - `csv` — leitura e parsing do arquivo CSV
  - `json` — serialização dos artefatos de saída
  - `re` — Expressões Regulares para NLP
  - `sys` — tratamento de erros e saída
  - `collections.defaultdict` — estruturas de dados para agregação

### 8.3 Tipografia

- **Geist Sans** — fonte principal (sans-serif, Google Fonts via Next.js)
- **Geist Mono** — fonte monoespaçada (para código, dados técnicos)
- Importadas via `next/font/google` para otimização automática

---

## 9. Fluxo de Execução Completo

### 9.1 Pipeline de Dados (Python → Frontend)

```
1. [INPUT] public/data.csv
   └── Arquivo CSV gerado manualmente a partir da RSL
   
2. [PROCESSAMENTO] scripts/process_data.py
   ├── csv.DictReader → leitura linha por linha
   ├── extract_chemical_metrics() → NLP + regex por artigo
   ├── categorize_system() → classificação semântica
   ├── categorize_source() → classificação semântica
   ├── map_circular_potential() → classificação semântica
   ├── calculate_radar_metrics() → normalização matemática
   ├── calculate_heatmap_data() → agregação de máximos
   └── calculate_sankey_data() → construção de grafo
   
3. [OUTPUT] public/advanced_data.json
   └── Array de objetos ArticleData com extractedMetrics

4. [OUTPUT] public/circularity_data.json
   └── { sankey: {...}, radar: {...}, heatmap: {...} }
   
5. [FETCH] hooks/useDashboardData.ts
   └── fetch("/advanced_data.json") + fetch("/circularity_data.json")
   
6. [STATE] app/page.tsx
   └── useState → dados carregados no estado React
   
7. [MEMO] app/page.tsx
   └── useMemo → dados derivados memoizados (filteredData, chartData, KPIs)
   
8. [RENDER] Componentes de Visualização
   ├── KPIs (divs com contadores)
   ├── DynamicChart × 5 (Recharts)
   ├── ChemicalConcentrationChart (Recharts Scatter)
   ├── CircularitySankey (Plotly)
   ├── SustainabilityRadar (Plotly)
   ├── DangerZoneHeatmap (Plotly)
   └── QuadroSection × 8 (Q2–Q9, tabelas + gráficos)
```

### 9.2 Fluxo de Interação do Usuário

```
Usuário altera filtro (País / Sistema / Busca)
        │
        ▼
setState() → re-render disparado
        │
        ▼
useMemo(filteredData) → novo array filtrado calculado
        │
        ▼
useMemo(chartData) → dados derivados recalculados
        │
        ▼
Todos os gráficos e KPIs re-renderizados com novos dados
```

---

## 10. Requisitos e Instruções de Implantação

### 10.1 Requisitos de Sistema

| Componente | Requisito Mínimo |
|-----------|-----------------|
| Sistema Operacional | Windows 10+, macOS 12+, Linux (Ubuntu 20.04+) |
| Node.js | ≥ 18.0 LTS |
| npm | ≥ 9.0 |
| Python | ≥ 3.8 |
| RAM | ≥ 4 GB |
| Espaço em Disco | ≥ 500 MB (incluindo `node_modules`) |
| Navegador | Chrome 100+, Firefox 100+, Edge 100+, Safari 15+ |

### 10.2 Instalação e Execução — Passo a Passo

**Passo 1: Clonar/Extrair o repositório**
```bash
cd aquicultura-circular
```

**Passo 2: Instalar dependências JavaScript**
```bash
npm install
```

**Passo 3: (Opcional) Processar dados com Python**
```bash
cd scripts
python process_data.py
# Saída esperada: "Successfully processed N rows."
cd ..
```

**Passo 4: Iniciar servidor de desenvolvimento**
```bash
npm run dev
```

**Passo 5: Acessar no navegador**
```
http://localhost:3000
```

**Passo 6: (Produção) Build otimizado**
```bash
npm run build
npm start
```

### 10.3 Variáveis de Configuração

| Arquivo | Parâmetro | Valor Padrão | Descrição |
|--------|-----------|-------------|-----------|
| `scripts/process_data.py` | `csv_file` | `'../public/data.csv'` | Caminho para o CSV da RSL |
| `scripts/process_data.py` | `json_advanced` | `'../public/advanced_data.json'` | Saída: dados processados |
| `scripts/process_data.py` | `json_circularity` | `'../public/circularity_data.json'` | Saída: dados de circularidade |
| `hooks/useDashboardData.ts` | URL do fetch | `"/advanced_data.json"` | Endereço do JSON no servidor |

---

## 11. Inovação Tecnológica e Contribuição Original

### 11.1 Originalidade do Software

O **Aquicultura Circular Dashboard** apresenta as seguintes contribuições técnicas originais:

1. **Motor NLP Especializado para Dados Aquícolas:** Diferentemente de ferramentas genéricas de análise de texto, o motor Python implementa padrões regex calibrados especificamente para o vocabulário científico da aquicultura (termos em português, espanhol e transliterações de abreviações químicas como DBO, DQO, TAN, BSF).

2. **Pipeline ETL Científico:** A integração entre extração computacional de dados de artigos científicos (normalmente realizada manualmente) e visualização interativa elimina um gargalo metodológico significativo nas revisões sistemáticas.

3. **Modelagem Matemática de Circularidade:** A normalização multidimensional de concentrações químicas por sistema de cultivo e a construção automática de grafos de fluxo de economia circular a partir de dados bibliométricos é uma abordagem metodológica inédita neste domínio.

4. **Interface Científica Adaptativa:** O sistema de alternância de tipos de gráfico com `DynamicChart`, combinado com filtragem reativa global, oferece uma experiência analítica que supera ferramentas de BI genéricas (como Power BI ou Tableau) em aderência ao contexto científico.

### 11.2 Diferenciação em Relação a Soluções Existentes

| Critério | Aquicultura Circular Dashboard | Power BI / Tableau | R Shiny | Python Dash |
|---------|-------------------------------|-------------------|---------|-------------|
| **Especialização de domínio** | Alta (aquicultura/RSL) | Baixa (genérico) | Baixa | Baixa |
| **NLP integrado para extração** | Sim | Não | Parcial | Parcial |
| **Sem dependência de nuvem** | Sim (standalone) | Não | Parcial | Sim |
| **Modelagem de circularidade** | Nativa | Não | Manual | Manual |
| **Portabilidade** | Alta (JSON estático) | Baixa | Média | Média |

---

## 12. Referências Técnicas

### 12.1 Documentação das Bibliotecas

- **Next.js 16:** https://nextjs.org/docs
- **React 19:** https://react.dev
- **Recharts:** https://recharts.org/en-US/api
- **Plotly.js:** https://plotly.com/javascript/
- **TailwindCSS v4:** https://tailwindcss.com/docs
- **lucide-react:** https://lucide.dev

### 12.2 Referências Metodológicas

- MOHER, D. et al. **Preferred reporting items for systematic reviews and meta-analyses: the PRISMA statement.** PLoS Medicine, v. 6, n. 7, e1000097, 2009.
- FAO. **The State of World Fisheries and Aquaculture 2022.** Rome: FAO, 2022.
- ELLEN MACARTHUR FOUNDATION. **Towards the Circular Economy: Economic and Business Rationale for an Accelerated Transition.** Cowes: EMF, 2013.
- TROELL, M. et al. **Does aquaculture add resilience to the global food system?** Proceedings of the National Academy of Sciences, v. 111, n. 37, p. 13257–13263, 2014.

---

*Documento gerado em: Junho de 2026*  
*Versão do Software: 0.1.0*  
*Para suporte técnico, contate o autor do software.*
