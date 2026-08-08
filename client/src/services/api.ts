import axios from 'axios';
import { Incident, ResourceItem, HospitalData, VolunteerData } from '../types';

const API_BASE = '/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('rescuesphere_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchIncidents = async () => {
  const res = await api.get<{ count: number; incidents: Incident[] }>('/incidents');
  return res.data.incidents;
};

export const createIncidentApi = async (formData: any) => {
  const res = await api.post<{ message: string; incident: Incident }>('/incidents', formData);
  return res.data;
};

export const triggerSosApi = async (sosData: any) => {
  const res = await api.post<{ message: string; incident: Incident }>('/incidents/sos', sosData);
  return res.data;
};

export const updateIncidentApi = async (id: string, updates: Partial<Incident>) => {
  const res = await api.patch<{ message: string; incident: Incident }>(`/incidents/${id}`, updates);
  return res.data.incident;
};

export const analyzeMediaApi = async (description: string, file?: File) => {
  const data = new FormData();
  data.append('description', description);
  if (file) {
    data.append('media', file);
  }
  const res = await api.post<{ success: boolean; analysis: any }>('/ai/analyze', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.analysis;
};

export const chatbotQueryApi = async (query: string, lang: string = 'en') => {
  const res = await api.post<{ query: string; answer: string }>('/ai/chatbot', { query, lang });
  return res.data.answer;
};

export const fetchAIPredictionsApi = async () => {
  const res = await api.get('/ai/predictions');
  return res.data;
};

export const fetchResourcesApi = async () => {
  const res = await api.get<{ count: number; resources: ResourceItem[] }>('/resources');
  return res.data.resources;
};

export const addResourceApi = async (resourceData: any) => {
  const res = await api.post<{ message: string; resource: ResourceItem }>('/resources', resourceData);
  return res.data.resource;
};

export const fetchHospitalsApi = async () => {
  const res = await api.get<HospitalData[]>('/portals/hospitals');
  return res.data;
};

export const updateHospitalApi = async (id: string, updates: Partial<HospitalData>) => {
  const res = await api.patch<HospitalData>(`/portals/hospitals/${id}`, updates);
  return res.data;
};

export const fetchVolunteersApi = async () => {
  const res = await api.get<VolunteerData[]>('/portals/volunteers');
  return res.data;
};

export const updateVolunteerApi = async (id: string, updates: Partial<VolunteerData>) => {
  const res = await api.patch<VolunteerData>(`/portals/volunteers/${id}`, updates);
  return res.data;
};

export const fetchSheltersApi = async () => {
  const res = await api.get<any[]>('/portals/shelters');
  return res.data;
};

export const fetchReportsSummaryApi = async () => {
  const res = await api.get('/reports/summary');
  return res.data;
};
