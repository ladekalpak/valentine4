// API utility for saving couple data to the server

declare global {
  interface ImportMeta {
    env: {
      VITE_API_URL?: string;
      [key: string]: string | undefined;
    };
  }
}

// ---- API base URL (Render backend) ----
const BASE = import.meta.env.VITE_API_URL;

if (!BASE) {
  console.error('❌ VITE_API_URL is not defined. Check Netlify environment variables.');
}

// ---- Allowed source values (must match backend enum) ----
export type SourceType = 'loveCalculator' | 'wishGenerator' | 'unknown';

// ---- Save couple data ----
export const saveCoupleData = async (
  name1: string,
  name2: string,
  source: SourceType = 'unknown'
) => {
  try {
    const response = await fetch(`${BASE}/api/couples`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name1: name1.trim(),
        name2: name2.trim(),
        source,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error('❌ Failed to save couple data:', err);
      return null;
    }

    const data = await response.json();
    console.log('✅ Couple data saved successfully:', data);
    return data;
  } catch (error) {
    console.error('❌ Error saving couple data:', error);
    return null;
  }
};

// ---- Get all couple combinations ----
export const getCoupleCombos = async () => {
  try {
    const response = await fetch(`${BASE}/api/couples`);
    if (!response.ok) throw new Error('Failed to fetch couple data');
    return await response.json();
  } catch (error) {
    console.error('❌ Error fetching couple data:', error);
    return [];
  }
};

// ---- Get statistics ----
export const getStats = async () => {
  try {
    const response = await fetch(`${BASE}/api/stats`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return await response.json();
  } catch (error) {
    console.error('❌ Error fetching stats:', error);
    return null;
  }
};
