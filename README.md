# Sistema de Visualização Científica para Revisão Sistemática em Aquicultura Circular
## *Aquicultura Circular Dashboard*

> **Tipo de Software:** Aplicação Web Interativa de Análise de Dados Científicos  
> **Domínio:** Aquicultura, Economia Circular, Gestão Ambiental  
> **Linguagem Principal:** TypeScript / Python  
> **Framework:** Next.js 16 + React 19  
> **Registro:** Documento Tecnológico — INPI (Instituto Nacional da Propriedade Industrial)

---

## Sumário

1. [Sobre o Software](#1-sobre-o-software)
2. [Contexto Científico e Motivação](#2-contexto-científico-e-motivação)
3. [Arquitetura do Sistema](#3-arquitetura-do-sistema)
4. [Metodologia de Desenvolvimento](#4-metodologia-de-desenvolvimento)
5. [Tecnologias e Bibliotecas](#5-tecnologias-e-bibliotecas)
6. [Módulos e Funcionalidades](#6-módulos-e-funcionalidades)
7. [Estrutura de Dados e Processamento](#7-estrutura-de-dados-e-processamento)
8. [Visualizações Científicas](#8-visualizações-científicas)
9. [Como Executar](#9-como-executar)
10. [Autoria e Licença](#10-autoria-e-licença)

---

## 1. Sobre o Software

O **Aquicultura Circular Dashboard** é um sistema de software científico desenvolvido para transformar dados brutos oriundos de uma **Revisão Sistemática de Literatura (RSL)** sobre valorização de dejetos e resíduos aquícolas em uma interface analítica interativa de alto impacto visual e científico.

O sistema integra um **motor de processamento matemático em Python** — responsável pela extração de métricas químicas quantitativas via Processamento de Linguagem Natural (NLP) com Expressões Regulares — com uma **aplicação web de alta performance** desenvolvida em Next.js/React, que renderiza múltiplos modelos de visualização científica (Sankey, Radar, Heatmap, Scatter, Bar e Pie Charts).

A plataforma é destinada a:
- **Pesquisadores** que necessitam explorar dados de RSL de forma visual e interativa
- **Gestores ambientais** que precisam tomar decisões baseadas em dados sobre tratamento de efluentes aquícolas
- **Órgãos reguladores e de fomento** que avaliam o potencial de circularidade na aquicultura

---

## 2. Contexto Científico e Motivação

A aquicultura é o setor de produção de proteína animal de crescimento mais rápido no mundo, respondendo por mais de 50% do consumo global de pescados (FAO, 2022). Paralelamente, os sistemas intensivos de cultivo geram volumes significativos de efluentes ricos em matéria orgânica, nutrientes (nitrogênio e fósforo), metais pesados e micropoluentes (antibióticos e hormônios).

A **Economia Circular** na aquicultura propõe o fechamento desses fluxos, transformando resíduos em insumos por meio de tecnologias como:
- Digestão anaeróbia para produção de biogás/biometano
- Bioconversão entomológica (*Black Soldier Fly* — BSF) para farinha proteica
- Recuperação de nutrientes para fertirrigação
- Cultivo integrado de microalgas

A dispersão do conhecimento científico sobre esses processos em dezenas de artigos internacionais torna imprescindível uma ferramenta que consolide, visualize e permita a exploração interativa desses dados — lacuna que este software preenche.

---

## 3. Arquitetura do Sistema

O sistema adota uma arquitetura de **processamento desacoplado** dividida em duas camadas funcionais:

```
┌─────────────────────────────────────────────────────────────────┐
│                    CAMADA DE PROCESSAMENTO                       │
│                                                                   │
│  CSV (RSL)  ──►  Python NLP Engine  ──►  advanced_data.json      │
│  (docs/)          (scripts/)              circularity_data.json   │
│                                           (public/)               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ (assets estáticos)
┌─────────────────────────────────────────────────────────────────┐
│                    CAMADA DE APRESENTAÇÃO                         │
│                                                                   │
│  Next.js App  ◄──  Custom Hook (fetch)  ──►  React State         │
│  (app/)             (hooks/)                  (useState/useMemo)  │
│      │                                                            │
│      ├──► Recharts (Bar, Pie, Line, Radar, Scatter)               │
│      ├──► Plotly.js (Sankey, scatterpolar, Heatmap)               │
│      └──► QuadroSection + DataTable (Tabelas interativas)         │
└─────────────────────────────────────────────────────────────────┘
```

### 3.1 Princípios Arquiteturais

| Princípio | Implementação |
|-----------|--------------|
| **Sem banco de dados** | Dados servidos como JSON estático via `public/` para máxima portabilidade |
| **Processamento offline** | Motor Python executado uma vez; frontend é puramente consumidor |
| **Lazy Loading** | Plotly.js carregado dinamicamente (`next/dynamic`) para preservar performance inicial |
| **Filtragem reativa** | `useMemo` com dependências dos estados de filtros garantindo re-renderização apenas quando necessário |

---

## 4. Metodologia de Desenvolvimento

### 4.1 Metodologia de Construção da Base de Dados

A base de dados foi construída seguindo o protocolo **PRISMA** (Preferred Reporting Items for Systematic Reviews and Meta-Analyses):

1. **Definição das perguntas de pesquisa (PICO):** Foram formuladas 9 perguntas estruturadas (Quadros Q1–Q9), cobrindo caracterização físico-química, tecnologias de tratamento, valorização em coprodutos, indicadores de qualidade da água, efeitos produtivos, barreiras e lacunas de pesquisa.

2. **Busca e Triagem:** Artigos identificados em bases como Web of Science, Scopus e Google Scholar, com critérios de inclusão/exclusão definidos.

3. **Extração de Dados:** Dados tabulados manualmente em planilha Excel/CSV, com campos padronizados para autoria, ano, país, sistema de cultivo, espécie, fonte do resíduo, métricas físico-químicas e potencial circular.

4. **Processamento Computacional:** Script Python (`scripts/process_data.py`) processa o CSV aplicando NLP (regex) para extração de valores numéricos e classificação semântica dos dados.

### 4.2 Metodologia de Desenvolvimento de Software

O software foi construído seguindo os princípios de **Component-Driven Development (CDD)** com React:

- **Design System:** Black & White minimalista com TailwindCSS v4
- **Componentização:** Componentes reutilizáveis com props tipadas via TypeScript
- **Separação de responsabilidades:** Hooks customizados para lógica de dados, componentes puramente visuais
- **Performance:** Memoização de cálculos derivados (`useMemo`), lazy loading de bibliotecas pesadas

---

## 5. Tecnologias e Bibliotecas

| Tecnologia | Versão | Função |
|-----------|--------|--------|
| **Next.js** | 16.2.5 | Framework React com SSR/CSR e roteamento |
| **React** | 19.2.4 | Biblioteca de UI baseada em componentes |
| **TypeScript** | ^5 | Tipagem estática e segurança de código |
| **Python** | 3.x | Motor matemático e NLP para processamento de dados |
| **Recharts** | ^3.8.1 | Gráficos compostos (Bar, Line, Pie, Radar, Scatter) |
| **Plotly.js** | ^3.5.1 | Visualizações científicas avançadas (Sankey, Heatmap, Polar) |
| **react-plotly.js** | ^2.6.0 | Wrapper React para Plotly |
| **TailwindCSS** | ^4 | Framework CSS utilitário para design system |
| **lucide-react** | ^1.14.0 | Biblioteca de ícones SVG |
| **papaparse** | ^5.5.3 | Parser CSV para JavaScript |

---

## 6. Módulos e Funcionalidades

### 6.1 Módulo de Filtros Globais
Sistema de filtragem reativa com três dimensões:
- **Busca textual** por título ou autoria (case-insensitive)
- **Filtro por País** (dropdown dinâmico gerado dos dados)
- **Filtro por Sistema de Cultivo** (dropdown dinâmico)

Todos os filtros operam via `useMemo` sobre o array de dados, propagando o estado filtrado para todos os KPIs e gráficos simultaneamente.

### 6.2 Módulo de KPIs
Três indicadores-chave computados dinamicamente:
- **Total de Artigos Analisados** — contagem do conjunto filtrado
- **Países Mapeados** — cardinalidade do conjunto `Set(pais)`
- **Espécies Estudadas** — cardinalidade do conjunto `Set(especie)`

### 6.3 Módulo de Visualizações Exploratórias (Recharts)
Seis visualizações modulares com alternância de tipo de gráfico:
1. **Trabalhos por País** — Barras horizontal / Rosca / Radar
2. **Sistemas de Cultivo** — Rosca / Barras / Radar
3. **Top Espécies Cultivadas** — Barras / Rosca / Linhas
4. **Fontes de Resíduo** — Rosca / Barras / Radar
5. **Frequência de Métricas Químicas** — Barras horizontal / Radar
6. **Concentração Numérica Extraída** — Scatter (Mapa de Calor) / Barras por métrica

### 6.4 Módulo de Circularidade e Balanço de Massa (Plotly)
Três análises avançadas alimentadas pelo motor Python:
1. **Diagrama de Fluxo Sankey** — fluxo Sistema → Fonte → Potencial de Reutilização
2. **Radar Multidimensional (Spider Chart)** — comparativo normalizado de poluentes por sistema
3. **Matriz de Risco Ambiental (Heatmap)** — concentrações máximas cruzando sistema × composto

### 6.5 Módulo de Base de Dados (9 Quadros)
Tabelas interativas para cada pergunta de pesquisa da RSL, com:
- Filtros independentes por campo-chave de cada quadro
- Busca textual global por todos os campos da linha
- Links externos automáticos para Google Acadêmico
- Alternância entre visualização tabular e gráfica

---

## 7. Estrutura de Dados e Processamento

### 7.1 Fluxo de Processamento Python

```python
# Entrada: CSV com dados brutos da RSL
# Saída: advanced_data.json + circularity_data.json

parse_concentration(text)     # Regex: extrai valores numéricos com unidades (mg/L, g/L)
extract_chemical_metrics(row) # NLP: mapeia termos químicos → concentrações
categorize_system(sistema)    # Semântica: classifica sistema de cultivo em categorias
categorize_source(fonte)      # Semântica: classifica fonte do resíduo
map_circular_potential(text)  # Semântica: identifica potencial de circularidade
calculate_radar_metrics(data) # Matemática: normaliza concentrações 0-100 por sistema
calculate_heatmap_data(data)  # Agregação: máximos por sistema × composto químico
calculate_sankey_data(data)   # Grafo: constrói nós e fluxos do diagrama Sankey
```

### 7.2 Estrutura do JSON Principal (`advanced_data.json`)

```json
[
  {
    "autoria": "Autor et al. (Ano)",
    "titulo": "Título do artigo",
    "pais": "País",
    "sistema": "Sistema de Cultivo",
    "especie": "Espécie Principal",
    "sys_cat": "Categoria do Sistema (RAS | Viveiros | IMTA | ...)",
    "src_cat": "Categoria da Fonte (Lodo | Efluentes | ...)",
    "pot_cat": "Potencial Circular (Biometano | Ração | Nutrientes | ...)",
    "fonteResiduo": "Descrição da fonte",
    "tipoDejeto": "Tipo de dejeto",
    "materiaOrganicaText": "Dados de DBO/DQO/TOC (texto bruto)",
    "nutrientesText": "Dados de N, P e compostos (texto bruto)",
    "ionsText": "Dados de íons e metais (texto bruto)",
    "extractedMetrics": {
      "DQO": { "min": 150.0, "max": 400.0, "unit": "mg/L" },
      "Amônia": { "min": 2.5, "max": 15.0, "unit": "mg/L" }
    }
  }
]
```

### 7.3 Estrutura de Dados de Circularidade (`circularity_data.json`)

```json
{
  "sankey": {
    "nodes": ["RAS", "Lodo / Sedimentos", "Biometano / Energia", ...],
    "sources": [0, 1, ...],
    "targets": [1, 2, ...],
    "values": [5, 3, ...]
  },
  "radar": {
    "RAS": [
      { "subject": "DQO", "A": 87.5, "raw": 350.0 },
      { "subject": "Amônia", "A": 62.3, "raw": 9.4 }
    ]
  },
  "heatmap": {
    "x": ["RAS", "Viveiros", "IMTA"],
    "y": ["DQO", "DBO", "Nitrato", "Amônia", "Sulfato", "Fosfato"],
    "z": [[400, 180, 0], [150, 80, 20], ...]
  }
}
```

---

## 8. Visualizações Científicas

### 8.1 Componente `DynamicChart` (Recharts)
Wrapper polimórfico que aceita `allowedTypes: ChartType[]` e renderiza o tipo selecionado dinamicamente. Suporta Bar (vertical/horizontal), Pie (donut), Line e Radar, com tooltips contextuais customizados.

### 8.2 `ChemicalConcentrationChart` (Recharts Scatter)
Mapa de calor de bolhas (Bubble Heatmap) onde eixo X = artigo/autor, eixo Y = composto químico e tamanho da bolha (ZAxis) = concentração normalizada extraída pelo motor Python. Permite drill-down por métrica específica em gráfico de barras.

### 8.3 `CircularitySankey` (Plotly)
Diagrama de Sankey construído com nós gerados automaticamente pelo algoritmo de grafo do motor Python. Cada nó representa uma entidade (sistema, fonte ou destino) e cada aresta representa a contagem de artigos documentando aquele fluxo.

### 8.4 `SustainabilityRadar` (Plotly Polar)
Gráfico polar com múltiplos traços sobrepostos (`scatterpolar`), um por sistema de cultivo. Os valores nos eixos são normalizados no intervalo [0, 100] em relação ao máximo global de cada poluente, permitindo comparação justa entre sistemas.

### 8.5 `DangerZoneHeatmap` (Plotly Heatmap)
Mapa de calor com escala de cores `YlOrRd` (Amarelo-Laranja-Vermelho), cruzando sistemas de cultivo (colunas) com compostos químicos (linhas) e intensidade representando a concentração máxima absoluta em mg/L reportada na literatura.

---

## 9. Como Executar

### 9.1 Pré-requisitos
- Node.js ≥ 18.0
- Python ≥ 3.8
- npm ≥ 9.0

### 9.2 Processamento dos Dados (Opcional)
Se a base CSV for atualizada, regenere os arquivos JSON:
```bash
cd scripts
python process_data.py
```
Os arquivos `public/advanced_data.json` e `public/circularity_data.json` serão atualizados.

### 9.3 Inicialização da Aplicação Web
```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```
Acesse em: `http://localhost:3000`

### 9.4 Build de Produção
```bash
npm run build
npm start
```

### 9.5 Estrutura de Diretórios

```
aquicultura-circular/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Layout raiz (fontes, metadata)
│   ├── page.tsx            # Página principal (Dashboard)
│   └── globals.css         # Estilos globais
├── components/
│   ├── charts/
│   │   ├── Charts.tsx      # DynamicChart + ChemicalConcentrationChart (Recharts)
│   │   └── PlotlyCharts.tsx# Sankey + Radar + Heatmap (Plotly)
│   └── ui/
│       ├── QuadroSection.tsx# Seção de quadro com filtros e alternância de view
│       └── DataTable.tsx   # Tabela genérica reutilizável
├── data/
│   └── quadros.ts          # Dados estáticos dos Quadros Q2–Q9
├── hooks/
│   └── useDashboardData.ts # Hook customizado para fetch dos JSONs
├── scripts/
│   ├── process_data.py     # Motor de processamento Python (NLP + Matemática)
│   └── read_docx.py        # Utilitário auxiliar de leitura
├── docs/                   # Documentação científica detalhada
│   ├── README.md           # Documentação técnica completa
│   └── documentacao_tecnica.docx # Documento Word para submissão INPI
├── public/
│   ├── data.csv            # Fonte de dados primária (RSL)
│   ├── advanced_data.json  # Dados processados pelo motor Python
│   └── circularity_data.json # Modelos matemáticos de circularidade
└── package.json
```

---

## 10. Autoria e Licença

**Autor:** João Ito  
**Instituição:** [Instituição de Pesquisa/Universidade]  
**Ano:** 2025–2026  
**Versão:** 0.1.0  

Este software foi desenvolvido como ferramenta de suporte à pesquisa científica em aquicultura e economia circular. Todos os direitos reservados ao(s) autor(es). Registro junto ao **INPI — Instituto Nacional da Propriedade Industrial** em andamento.

---

> 📄 Para documentação técnica detalhada, incluindo diagramas de arquitetura, especificações de código e análise científica aprofundada, consulte [`/docs/README.md`](./docs/README.md).
