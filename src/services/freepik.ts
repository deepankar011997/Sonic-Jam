const API_KEY = 'FPSX4ed0e7aa89d0b0b680f93a56febacf68';
const BASE_URL = 'https://api.freepik.com/v1';

interface FreepikSearchParams {
  query: string;
  limit?: number;
  page?: number;
}

interface FreepikImage {
  id: string;
  url: string;
  thumbnail: string;
  title: string;
}

// Search for illustrations on Freepik
export async function searchIllustrations(params: FreepikSearchParams): Promise<FreepikImage[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/resources/search?query=${encodeURIComponent(params.query)}&limit=${params.limit || 10}&page=${params.page || 1}`,
      {
        headers: {
          'x-api-key': API_KEY,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Freepik API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Transform response to our format
    return data.data?.map((item: any) => ({
      id: item.id,
      url: item.image?.url || item.url,
      thumbnail: item.image?.thumbnail || item.thumbnail,
      title: item.title || item.name || '',
    })) || [];
  } catch (error) {
    console.error('Error fetching from Freepik:', error);
    return [];
  }
}

// Pre-defined illustrations for different sections
export const illustrationQueries = {
  hero: 'sound waves audio workshop',
  agenda: 'agenda schedule planning',
  feedback: 'success checkmark confirmation',
  branding: 'brand logo identity',
  guidance: 'navigation compass direction',
  emotion: 'emotion feeling heart music',
  icebreaker: 'group discussion team',
  sonicAudit: 'audio analysis sound wave',
  creative: 'creative design art idea',
} as const;
