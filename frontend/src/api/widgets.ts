import axios from 'axios';
import { WidgetDataResponse } from '../types/widgets';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export const fetchWidgetData = async (
  dataSource: { endpoint: string; params?: Record<string, any> }
): Promise<WidgetDataResponse> => {
  const response = await axios.get(`${API_BASE}${dataSource.endpoint}`, {
    params: dataSource.params,
  });
  return response.data;
};