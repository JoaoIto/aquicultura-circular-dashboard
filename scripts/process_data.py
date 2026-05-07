import csv
import json
import re
import sys
from collections import defaultdict

def parse_concentration(text):
    if not text:
        return None
    text = text.replace(',', '.')
    matches = re.findall(r'(\d+(?:\.\d+)?)\s*(?:a|-|–)\s*(\d+(?:\.\d+)?)\s*(mg/L|g/L|g/reator|µg/L)', text)
    if matches:
        return {"min": float(matches[0][0]), "max": float(matches[0][1]), "unit": matches[0][2]}
    single_matches = re.findall(r'(\d+(?:\.\d+)?)\s*(mg/L|g/L|g/reator|µg/L)', text)
    if single_matches:
        return {"min": float(single_matches[0][0]), "max": float(single_matches[0][0]), "unit": single_matches[0][1]}
    return None

def extract_chemical_metrics(row):
    combined_text = f"{row.get('Matéria Orgânica e Carbono (DBO, DQO, TOC)', '')} | {row.get('Nutrientes Detalhados (N, P e compostos)', '')} | {row.get('Íons, Metais e Poluentes', '')}"
    metrics = {}
    terms = {
        "DBO": [r'DBO', r'DBO5'],
        "DQO": [r'DQO'],
        "Nitrato": [r'Nitrato', r'NO3'],
        "Amônia": [r'Amônia', r'Amônio', r'TAN'],
        "Fosfato": [r'Fosfato', r'PO4', r'Ortofosfato'],
        "Sulfato": [r'Sulfato', r'SO4']
    }
    for term_name, patterns in terms.items():
        for pattern in patterns:
            match = re.search(f"{pattern}[^;\\|]*", combined_text, re.IGNORECASE)
            if match:
                context = match.group(0)
                conc = parse_concentration(context)
                if conc:
                    metrics[term_name] = conc
                    break
    return metrics

def map_circular_potential(text):
    text = text.lower()
    if 'biometano' in text or 'biogás' in text: return 'Biometano / Energia'
    if 'proteína' in text or 'ração' in text or 'mosca' in text or 'bsf' in text: return 'Ração Animal / Proteína'
    if 'remineralização' in text or 'nutrientes' in text or 'adubo' in text: return 'Recuperação de Nutrientes'
    if 'microalgas' in text or 'biomassa' in text: return 'Biomassa de Microalgas'
    if 'desnitrificação' in text or 'remoção' in text: return 'Tratamento / Remoção de N'
    return 'Descarte / Reuso Não Especificado'

def categorize_system(sistema):
    s = sistema.lower()
    if 'ras' in s: return 'RAS'
    if 'salina' in s or 'salobra' in s: return 'Aquicultura Salina/Salobra'
    if 'viveiros' in s or 'cercados' in s: return 'Viveiros'
    if 'imta' in s: return 'IMTA'
    return 'Outros Sistemas'

def categorize_source(fonte):
    f = fonte.lower()
    if 'lodo' in f or 'sedimento' in f or 'fundo' in f: return 'Lodo / Sedimentos'
    if 'efluente' in f or 'água' in f: return 'Efluentes Líquidos'
    if 'backwash' in f or 'retrolavagem' in f or 'espumada' in f: return 'Concentrado / Retrolavagem'
    return 'Outros'

def calculate_radar_metrics(data):
    # Aggregate max concentrations by System Category
    sys_metrics = defaultdict(lambda: defaultdict(list))
    for d in data:
        sys = d['sys_cat']
        for k, v in d['extractedMetrics'].items():
            if v['unit'] == 'mg/L': # Normalize units for radar
                sys_metrics[sys][k].append(v['max'])
    
    # Calculate average max per system
    radar_data = {}
    chemicals = ["DQO", "DBO", "Nitrato", "Amônia", "Sulfato", "Fosfato"]
    
    # Find global max for each chemical for normalization (0-100 scale)
    global_max = {c: 0 for c in chemicals}
    for sys, metrics in sys_metrics.items():
        for c in chemicals:
            if c in metrics and metrics[c]:
                avg_val = sum(metrics[c]) / len(metrics[c])
                if avg_val > global_max[c]: global_max[c] = avg_val

    for sys, metrics in sys_metrics.items():
        if sys == 'Outros Sistemas': continue
        sys_data = []
        for c in chemicals:
            val = 0
            if c in metrics and metrics[c]:
                val = sum(metrics[c]) / len(metrics[c])
            # Normalize to 0-100 based on global max. If no data, 0.
            # 100 means this system has the highest concentration average of this pollutant.
            norm_val = (val / global_max[c] * 100) if global_max[c] > 0 else 0
            sys_data.append({"subject": c, "A": round(norm_val, 2), "raw": round(val, 2)})
        radar_data[sys] = sys_data
        
    return radar_data

def calculate_heatmap_data(data):
    # Heatmap: System vs Chemicals (Z = Raw Max Concentration)
    sys_chem_max = defaultdict(lambda: defaultdict(float))
    chemicals = ["DQO", "DBO", "Nitrato", "Amônia", "Sulfato", "Fosfato"]
    systems = set()
    
    for d in data:
        sys = d['sys_cat']
        if sys == 'Outros Sistemas': continue
        systems.add(sys)
        for c in chemicals:
            if c in d['extractedMetrics']:
                val = d['extractedMetrics'][c]['max']
                if d['extractedMetrics'][c]['unit'] == 'mg/L':
                    if val > sys_chem_max[sys][c]:
                        sys_chem_max[sys][c] = val
                        
    z_data = []
    x_data = list(systems)
    y_data = chemicals
    
    for c in y_data:
        row = []
        for s in x_data:
            row.append(sys_chem_max[s][c])
        z_data.append(row)
        
    return {"x": x_data, "y": y_data, "z": z_data}

def calculate_sankey_data(data):
    # Sankey nodes: Systems, Sources, Potentials
    nodes_map = {}
    nodes_list = []
    def get_node_id(name):
        if name not in nodes_map:
            nodes_map[name] = len(nodes_list)
            nodes_list.append(name)
        return nodes_map[name]

    # Calculate flows (counts of articles mapping these pathways)
    links_counts = defaultdict(int)
    for d in data:
        sys_id = get_node_id(d['sys_cat'])
        src_id = get_node_id(d['src_cat'])
        pot_id = get_node_id(d['pot_cat'])
        
        links_counts[(sys_id, src_id)] += 1
        links_counts[(src_id, pot_id)] += 1
        
    sources = []
    targets = []
    values = []
    for (src, tgt), val in links_counts.items():
        sources.append(src)
        targets.append(tgt)
        values.append(val)
        
    return {"nodes": nodes_list, "sources": sources, "targets": targets, "values": values}

def main():
    csv_file = '../public/data.csv'
    json_advanced = '../public/advanced_data.json'
    json_circularity = '../public/circularity_data.json'
    
    try:
        with open(csv_file, mode='r', encoding='utf-8') as f:
            content = f.read()
            lines = content.split('\n')
            if 'Tabela 1' in lines[0]:
                lines = lines[1:]
            
            reader = csv.DictReader(lines)
            data = []
            
            for row in reader:
                if not row.get('Título do Trabalho'):
                    continue
                    
                metrics = extract_chemical_metrics(row)
                sys_cat = categorize_system(row.get("Sistema de Cultivo", ""))
                src_cat = categorize_source(row.get("Fonte do Resíduo", ""))
                
                # Combine titles/abstract elements to find circular potential
                full_text = f"{row.get('Título do Trabalho', '')} {row.get('Matéria Orgânica e Carbono (DBO, DQO, TOC)', '')} {row.get('Nutrientes Detalhados (N, P e compostos)', '')}"
                pot_cat = map_circular_potential(full_text)
                
                row_clean = {
                    "autoria": row.get("Autoria (Ano)", ""),
                    "titulo": row.get("Título do Trabalho", ""),
                    "pais": row.get("País", ""),
                    "sistema": row.get("Sistema de Cultivo", ""),
                    "especie": row.get("Espécie Principal", "Não Especificada"),
                    "sys_cat": sys_cat,
                    "src_cat": src_cat,
                    "pot_cat": pot_cat,
                    "fonteResiduo": row.get("Fonte do Resíduo", ""),
                    "tipoDejeto": row.get("Tipo de Dejeto", ""),
                    "materiaOrganicaText": row.get("Matéria Orgânica e Carbono (DBO, DQO, TOC)", ""),
                    "nutrientesText": row.get("Nutrientes Detalhados (N, P e compostos)", ""),
                    "ionsText": row.get("Íons, Metais e Poluentes", ""),
                    "extractedMetrics": metrics
                }
                data.append(row_clean)
                
        # 1. Save original advanced data
        with open(json_advanced, mode='w', encoding='utf-8') as out:
            json.dump(data, out, ensure_ascii=False, indent=2)
            
        # 2. Calculate and save Circularity/Plotly data
        radar_data = calculate_radar_metrics(data)
        heatmap_data = calculate_heatmap_data(data)
        sankey_data = calculate_sankey_data(data)
        
        circularity_payload = {
            "radar": radar_data,
            "heatmap": heatmap_data,
            "sankey": sankey_data
        }
        
        with open(json_circularity, mode='w', encoding='utf-8') as out:
            json.dump(circularity_payload, out, ensure_ascii=False, indent=2)
            
        print(f"Successfully processed {len(data)} rows.")
        print(f"Saved {json_advanced} and {json_circularity}")
        
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
