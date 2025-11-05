import axios from 'axios';

const API_URL = '/api/parser';

export interface ParseOptions {
  url: string;
  usePuppeteer?: boolean;
  selectors?: {
    title?: string;
    content?: string;
    items?: string;
  };
}

export interface ParsedData {
  url: string;
  title?: string;
  content?: string;
  items?: string[];
  timestamp: Date;
}

class ParserService {
  async parse(options: ParseOptions): Promise<ParsedData> {
    const response = await axios.post<ParsedData>(`${API_URL}/parse`, options);
    return response.data;
  }
}

export const parserService = new ParserService();

