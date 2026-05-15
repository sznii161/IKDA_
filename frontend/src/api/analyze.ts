import axios from 'axios';
import { AnalyzeResponse } from '../types';

const BASE = 'http://127.0.0.1:8000/api';

export const analyzeText = async (text: string): Promise<AnalyzeResponse> => {
  const res = await axios.post(`${BASE}/analyze/`, { text });
  return res.data;
};

export const fetchUrlText = async (url: string): Promise<string> => {
  const res = await axios.post(`${BASE}/fetch-url/`, { url });
  return res.data.text;
};
