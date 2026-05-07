import csv
import json
import re
import sys

def parse_concentration(text):
    # Try to find numbers followed by mg/L or similar
    # e.g., "129-404 mg/L", "96,6 mg/L", "1.8-34.8 g"
    if not text:
        return None
    
    # Replace comma with dot for decimals
    text = text.replace(',', '.')
    
    # Regex to find numbers and ranges
    matches = re.findall(r'(\d+(?:\.\d+)?)\s*(?:a|-|–)\s*(\d+(?:\.\d+)?)\s*(mg/L|g/L|g/reator|µg/L)', text)
    if matches:
        return {"min": float(matches[0][0]), "max": float(matches[0][1]), "unit": matches[0][2]}
    
    # Regex to find single numbers
    single_matches = re.findall(r'(\d+(?:\.\d+)?)\s*(mg/L|g/L|g/reator|µg/L)', text)
    if single_matches:
        return {"min": float(single_matches[0][0]), "max": float(single_matches[0][0]), "unit": single_matches[0][1]}
        
    return None

def extract_chemical_metrics(row):
    combined_text = f"{row.get('Matéria Orgânica e Carbono (DBO, DQO, TOC)', '')} | {row.get('Nutrientes Detalhados (N, P e compostos)', '')} | {row.get('Íons, Metais e Poluentes', '')}"
    
    metrics = {}
    
    # Search for specific terms and try to extract numbers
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
            # Find the context window around the term
            # e.g. "DQO (129-404 mg/L)"
            match = re.search(f"{pattern}[^;\|]*", combined_text, re.IGNORECASE)
            if match:
                context = match.group(0)
                conc = parse_concentration(context)
                if conc:
                    metrics[term_name] = conc
                    break
    return metrics

def main():
    csv_file = '../public/data.csv'
    json_file = '../public/advanced_data.json'
    
    try:
        with open(csv_file, mode='r', encoding='utf-8') as f:
            content = f.read()
            # Skip first line if it's the title
            lines = content.split('\n')
            if 'Tabela 1' in lines[0]:
                lines = lines[1:]
            
            reader = csv.DictReader(lines)
            data = []
            
            for row in reader:
                if not row.get('Título do Trabalho'):
                    continue
                    
                metrics = extract_chemical_metrics(row)
                
                # Cleanup some fields
                row_clean = {
                    "autoria": row.get("Autoria (Ano)", ""),
                    "titulo": row.get("Título do Trabalho", ""),
                    "pais": row.get("País", ""),
                    "sistema": row.get("Sistema de Cultivo", ""),
                    "especie": row.get("Espécie Principal", ""),
                    "fonteResiduo": row.get("Fonte do Resíduo", ""),
                    "tipoDejeto": row.get("Tipo de Dejeto", ""),
                    "materiaOrganicaText": row.get("Matéria Orgânica e Carbono (DBO, DQO, TOC)", ""),
                    "nutrientesText": row.get("Nutrientes Detalhados (N, P e compostos)", ""),
                    "ionsText": row.get("Íons, Metais e Poluentes", ""),
                    "extractedMetrics": metrics
                }
                data.append(row_clean)
                
        with open(json_file, mode='w', encoding='utf-8') as out:
            json.dump(data, out, ensure_ascii=False, indent=2)
            
        print(f"Successfully processed {len(data)} rows and saved to {json_file}")
        
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
