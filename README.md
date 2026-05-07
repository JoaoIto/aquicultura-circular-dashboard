# Dashboard Aquicultura Circular

## Sumário
1. [Sobre o Projeto](#sobre-o-projeto)
2. [Arquitetura e Fluxo de Dados](#arquitetura-e-fluxo-de-dados)
3. [Tecnologias Utilizadas](#tecnologias-utilizadas)
4. [Visualizações e Funcionalidades](#visualizações-e-funcionalidades)
5. [Como Executar o Projeto](#como-executar-o-projeto)

---

## Sobre o Projeto

O Dashboard Aquicultura Circular é uma aplicação web interativa desenvolvida para apresentar os resultados de uma Revisão Sistemática de Literatura (RSL) sobre a valorização de dejetos e resíduos aquícolas. O principal objetivo da plataforma é transformar dados científicos densos (tabelas e textos complexos) em inteligência visual e gerencial de alto impacto.

Através de uma interface profissional e minimalista (Black and White Design System), pesquisadores e gestores conseguem analisar as principais espécies estudadas, os sistemas de cultivo de origem e explorar o mapeamento quantitativo das concentrações químicas reportadas nos trabalhos científicos globais. A plataforma se destaca por incluir análises de balanço de massa e fluxos de economia circular extraídos diretamente da literatura.

---

## Arquitetura e Fluxo de Dados

A solução adota uma arquitetura de dados moderna que aproveita o melhor do processamento científico e da renderização web, dispensando banco de dados para garantir altíssima performance e portabilidade.

1. **Fonte de Dados Primária**: Arquivo CSV gerado a partir da extração sistemática dos artigos originais.
2. **Motor Matemático e NLP (Python)**: O script de processamento atua extraindo variáveis quantitativas exatas de textos não estruturados usando Expressões Regulares (Regex). Além disso, ele processa simulações matemáticas e normalizações baseadas na literatura para estruturar modelos multidimensionais.
3. **Armazenamento de Estado (JSON)**: O Python gera artefatos otimizados (`advanced_data.json` e `circularity_data.json`) que consolidam todo o conhecimento.
4. **Consumo no Frontend (Next.js)**: A aplicação React, por meio de Custom Hooks, consome esses artefatos assincronamente e os injeta nos componentes visuais interativos.

---

## Tecnologias Utilizadas

A stack tecnológica foi rigorosamente selecionada visando performance de front-end e processamento robusto para modelagem científica:

- **Next.js / React**: Framework base para renderização client-side e server-side veloz.
- **TypeScript**: Garantia de tipagem estática e escalabilidade.
- **Python**: Utilizado como motor matemático de extração profunda e processamento de linguagem natural focado em métricas químicas.
- **Plotly.js**: Biblioteca padrão da indústria científica para visualizações complexas (Sankey, Heatmaps e Radar), carregada de forma dinâmica (Lazy Load) para preservar a performance.
- **Recharts**: Biblioteca leve e componetizada para gráficos modulares dinâmicos.
- **TailwindCSS**: Utilitário CSS focado em performance para o Design System minimalista.

---

## Visualizações e Funcionalidades

A interface maximiza a experiência analítica, dividindo-se em duas camadas: Inteligência Exploratória e Análise de Circularidade.

### 1. Painel de KPIs e Gráficos Modulares (Recharts)
Filtros globais que atualizam a aplicação inteira em tempo real e gráficos com botões de alternância (Barras, Linhas, Rosca, Radar):
- **Trabalhos por País**: Dispersão geográfica das pesquisas.
- **Sistemas de Cultivo**: Proporção dos métodos analisados (RAS, Viveiros, etc).
- **Top Espécies Cultivadas**: Entendimento de quais organismos têm maior representatividade.
- **Fontes de Resíduo**: Origem física dos efluentes mapeados (Lodo, Efluentes Líquidos).
- **Frequência de Métricas Quimicas**: Contagem de medições para compostos específicos.
- **Gráfico de Concentração Numérica**: Visualização das maiores concentrações químicas encontradas em mg/L.

### 2. Análise de Circularidade e Balanço de Massa (Plotly)
Módulo avançado de visualização baseada nos cálculos do motor matemático Python:
- **Diagrama de Fluxo Sankey**: Mapeamento real das rotas da economia circular na literatura. Demonstra visualmente a origem do resíduo (ex: RAS), a fonte (ex: Lodo) e seu respectivo potencial de reutilização documentado (ex: Biometano ou Recuperação de Nutrientes).
- **Radar Multidimensional (Spider Chart)**: Gráfico polar comparando o acúmulo e os níveis médios máximos de poluentes entre diferentes ecossistemas (Sistemas de Cultivo), normalizados globalmente.
- **Matriz de Risco Ambiental (Heatmap)**: Visualização térmica cruzando sistemas de cultivo e toxinas, evidenciando onde ocorrem os picos de contaminação e de demanda de tratamento absoluto.

### 3. Base de Dados Interativa
Tabela estruturada contendo todos os dados qualitativos da RSL, acoplada com links gerados dinamicamente para busca direta dos trabalhos no Google Acadêmico.

---

## Como Executar o Projeto

Para processar novos dados ou rodar a aplicação localmente:

### Extraindo Novos Dados (Opcional)
Se os dados originais sofrerem atualização, basta rodar o motor Python para regerar a base matemática:
```bash
cd scripts
python process_data.py
```

### Inicializando o Servidor Web
Com os JSONs matemáticos gerados, instale as dependências front-end e inicie a aplicação:
```bash
npm install
npm run dev
```

Acesse localmente através do navegador no endereço `localhost:3000`.
