import { useState, useEffect } from "react";

export interface ArticleData {
  autoria: string;
  titulo: string;
  pais: string;
  sistema: string;
  sys_cat: string;
  src_cat: string;
  pot_cat: string;
  especie: string;
  fonteResiduo: string;
  tipoDejeto: string;
  materiaOrganicaText: string;
  nutrientesText: string;
  ionsText: string;
  extractedMetrics: Record<string, { min: number, max: number, unit: string }>;
  [key: string]: any;
}

export function useDashboardData() {
  const [data, setData] = useState<ArticleData[]>([]);
  const [circularityData, setCircularityData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch original dataset
        const responseData = await fetch("/advanced_data.json");
        const parsedData = await responseData.json();
        
        // Fetch mathematical models for Plotly
        const responseCircularity = await fetch("/circularity_data.json");
        const parsedCircularity = await responseCircularity.json();
        
        setData(parsedData);
        setCircularityData(parsedCircularity);
        setLoading(false);
      } catch (error) {
        console.error("Error loading JSON:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, circularityData, loading };
}
