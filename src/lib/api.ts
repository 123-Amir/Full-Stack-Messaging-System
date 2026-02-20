const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface Email {
  id: number;
  recipient: string;
  subject: string;
  body: string;
  created_at: string;
}

export interface SMS {
  id: number;
  mobile: string;
  message: string;
  created_at: string;
}

export interface WhatsApp {
  id: number;
  number: string;
  message: string;
  created_at: string;
}

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(error.detail || 'API request failed');
  }
  return response.json();
};

// DRF pagination ko handle karne ke liye helper
const extractResults = async <T>(response: Response): Promise<T[]> => {
  const data = await handleResponse(response);

  // Agar direct array mila
  if (Array.isArray(data)) {
    return data as T[];
  }

  // DRF paginated response: { count, next, previous, results: [...] }
  if (data && Array.isArray((data as any).results)) {
    return (data as any).results as T[];
  }

  // Fallback: empty array
  return [];
};

export const emailApi = {
  list: async (): Promise<Email[]> => {
    const response = await fetch(`${API_URL}/emails/`);
    return extractResults<Email>(response);
  },

  create: async (data: Omit<Email, 'id' | 'created_at'>): Promise<Email> => {
    const response = await fetch(`${API_URL}/emails/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },
};

export const smsApi = {
  list: async (): Promise<SMS[]> => {
    const response = await fetch(`${API_URL}/sms/`);
    return extractResults<SMS>(response);
  },

  create: async (data: Omit<SMS, 'id' | 'created_at'>): Promise<SMS> => {
    const response = await fetch(`${API_URL}/sms/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },
};

export const whatsappApi = {
  list: async (): Promise<WhatsApp[]> => {
    const response = await fetch(`${API_URL}/whatsapp/`);
    return extractResults<WhatsApp>(response);
  },

  create: async (data: Omit<WhatsApp, 'id' | 'created_at'>): Promise<WhatsApp> => {
    const response = await fetch(`${API_URL}/whatsapp/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },
};
