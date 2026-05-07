# Dashboard Aquicultura Circular

## Sumário
1. [Sobre o Projeto](#sobre-o-projeto)
2. [Arquitetura e Fluxo de Dados](#arquitetura-e-fluxo-de-dados)
3. [Tecnologias Utilizadas](#tecnologias-utilizadas)
4. [Visualizações e Funcionalidades](#visualizações-e-funcionalidades)
5. [Como Executar o Projeto](#como-executar-o-projeto)

---

## Sobre o Projeto

O Dashboard Aquicultura Circular é uma aplicacao web interativa desenvolvida para apresentar os resultados de uma Revisao Sistematica de Literatura (RSL) sobre a valorizacao de dejetos e residuos aquicolas. O principal objetivo da plataforma e transformar dados cientificos densos (tabelas e textos complexos) em inteligência visual e gerencial.

Atraves de uma interface profissional e minimalista (Black and White Design System), pesquisadores e gestores conseguem analisar as principais especies estudadas, os sistemas de cultivo de origem e, de forma inovadora, explorar o mapeamento quantitativo das concentracoes quimicas (como DQO, DBO, Nitrato e Fosfato) reportadas nos trabalhos cientificos globais.

---

## Arquitetura e Fluxo de Dados

A solucao adota uma arquitetura hibrida que aproveita o melhor do processamento backend para extracao profunda e a agilidade do frontend para apresentacao client-side interativa, dispensando a necessidade de banco de dados relacionais e infraestrutura complexa.

1. **Fonte de Dados**: O arquivo fonte primario e uma planilha CSV gerada a partir da extracao sistematica dos artigos.
2. **Processamento em Python (Deep Analytics)**: O script `scripts/process_data.py` atua como um motor de processamento de linguagem natural focado em expressoes regulares (Regex). Ele varre as descricoes textuais complexas do CSV e extrai variaveis quantitativas exatas (concentracoes, minimos, maximos e unidades de medida).
3. **Estado Estatico (JSON)**: O Python gera um artefato otimizado `advanced_data.json` que consolida todo o conhecimento extraido.
4. **Consumo no Frontend**: A aplicacao Next.js, por meio de Custom Hooks (`useDashboardData.ts`), consome este JSON de forma assincrona e injeta nos componentes visuais com alta performance.

---

## Tecnologias Utilizadas

A stack tecnologica foi escolhida visando performance, escalabilidade e design sofisticado:

- **Next.js / React**: Framework base para a criacao de uma Single Page Application performatica.
- **TypeScript**: Tipagem estatica para garantir integridade na passagem de dados dos graficos.
- **TailwindCSS**: Utilitario CSS utilizado para desenhar a interface e padronizar o design system sem a necessidade de bibliotecas de componentes pesadas.
- **Recharts**: Biblioteca de renderizacao de graficos focada em React, que proporciona personalizacao total de tooltips, eixos e cores.
- **Python**: Utilizado para script de limpeza, processamento e extracao profunda (Deep Analysis) de metricas quimicas usando a biblioteca `re` (Regex) nativa.
- **Lucide React**: Biblioteca de iconografia limpa e moderna.

---

## Visualizações e Funcionalidades

A interface foi desenhada para maximizar a experiencia do usuario (UX) ao explorar dados cientificos. Os modulos incluem:

### 1. Painel de KPIs e Filtros Dinamicos
- Resumo executivo de Artigos Analisados, Paises Mapeados e Especies Estudadas.
- Filtros globais por Pais, Sistema de Cultivo ou Busca Textual que atualizam a aplicacao inteira em tempo real.

### 2. Graficos Independentes e Modulares
Gráficos com botoes de alternancia (Toggles) que permitem mudar o tipo de visualizacao (Barras, Rosca, Linha, Radar) em tempo real:
- **Trabalhos por Pais**: Dispersao geografica das pesquisas.
- **Sistemas de Cultivo**: Proporcao dos metodos analisados (RAS, Viveiros, etc).
- **Top Especies Cultivadas**: Entendimento de quais organismos tem maior representatividade.
- **Frequencia de Metricas Quimicas**: Contagem de citacoes para compostos exatos.

### 3. Grafico de Concentracao Numerica (Heatmap e Barras)
Substituindo tabelas longas por correlacao visual de alta densidade:
- **Visao Geral (Mapa de Calor)**: Um grafico de dispersao (Scatter Chart) em que o tamanho das bolhas representa a intensidade relativa da concentracao de qualquer composto em cada artigo.
- **Barras de Maxima Concentracao**: Ao selecionar uma variavel especifica (ex: DQO), o grafico plota as barras contendo o valor exato (em mg/L) e permite visualizacao focada comparando trabalhos.

### 4. Base de Dados Detalhada Interativa
Tabela clean e estilizada contendo todos os dados qualitativos da Revisao Sistematica (Qual e a fonte do residuo, especificacoes do dejeto). Cada linha possui um botao dinamico que direciona o usuario para a busca direta do artigo original no Google Academico.

---

## Como Executar o Projeto

Para processar novos dados ou rodar a aplicacao localmente, siga os passos abaixo:

### Extraindo Novos Dados (Opcional)
Se o `data.csv` foi atualizado com novas ocorrencias da literatura:
```bash
cd scripts
python process_data.py
```

### Inicializando o Servidor de Desenvolvimento
Apos garantir que as dependencias estao instaladas, inicie o servidor:
```bash
npm install
npm run dev
```

Acesse localmente atraves do navegador no endereco padrao de desenvolvimento do Next.js.
