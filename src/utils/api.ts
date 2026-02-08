// API utility for saving couple data to the server
declare global {
  interface ImportMeta {
    env: {
      VITE_API_URL?: string;
      [key: string]: string | undefined;
    };
  }
}

const API_URL = (import.meta.env.VITE_API_URL ?? '') as string;
const BASE = API_URL || '';

export const saveCoupleData = async (name1: string, name2: string, source: string) => {
  try {
    const response = await fetch(`${BASE}/api/couples`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name1: name1.trim(),
        name2: name2.trim(),
        source: source
      })
    });

    if (!response.ok) {
      throw new Error('Failed to save couple data');
    }

    const data = await response.json();
    console.log('Couple data saved successfully:', data);
    return data;
  } catch (error) {
    console.error('Error saving couple data:', error);
    // Fail silently - don't disrupt user experience
  }
};

export const getCoupleCombos = async () => {
  try {
    const response = await fetch(`${BASE}/api/couples`);
    if (!response.ok) throw new Error('Failed to fetch data');
    return await response.json();
  } catch (error) {
    console.error('Error fetching couple data:', error);
    return [];
  }
};

export const getStats = async () => {
  try {
    const response = await fetch(`${BASE}/api/stats`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return await response.json();
  } catch (error) {
    console.error('Error fetching stats:', error);
    return null;
  }
};
