import { Request, Response } from 'express';
import { initialIncidents } from '../config/inMemoryDb';
import { geminiService } from '../services/geminiService';
import { broadcastEvent } from '../services/socketService';

let incidentsStore = [...initialIncidents];

export const getIncidents = async (req: Request, res: Response) => {
  const { type, priority, status } = req.query;
  let result = [...incidentsStore];

  if (type) {
    result = result.filter((i) => i.disasterType.toLowerCase() === String(type).toLowerCase());
  }
  if (priority) {
    result = result.filter((i) => i.priority.toLowerCase() === String(priority).toLowerCase());
  }
  if (status) {
    result = result.filter((i) => i.status.toLowerCase() === String(status).toLowerCase());
  }

  return res.json({
    count: result.length,
    incidents: result,
  });
};

export const getIncidentById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const incident = incidentsStore.find((i) => i._id === id);
  if (!incident) {
    return res.status(404).json({ message: 'Incident not found.' });
  }
  return res.json(incident);
};

export const createIncident = async (req: Request, res: Response) => {
  try {
    const { title, disasterType, priority, description, victimCount, location, reporter, mediaUrls } = req.body;

    const aiScan = await geminiService.analyzeDisasterMedia(
      `${title}. ${description}. Type: ${disasterType}. Victims: ${victimCount}`
    );

    const newIncident = {
      _id: 'inc_' + Date.now(),
      title: title || `${disasterType} Emergency Reported`,
      disasterType: disasterType || aiScan.disasterType,
      priority: priority || (aiScan.severityScore > 85 ? 'Critical' : 'High'),
      status: 'Reported',
      description: description || 'No detailed description supplied.',
      victimCount: Number(victimCount) || 0,
      location: {
        lat: Number(location?.lat) || 40.7128,
        lng: Number(location?.lng) || -74.006,
        address: location?.address || 'GPS Location Coordinates Provided',
        landmark: location?.landmark || '',
      },
      reporter: {
        name: reporter?.name || 'Citizen Reporter',
        phone: reporter?.phone || '',
        isAnonymous: reporter?.isAnonymous || false,
      },
      mediaUrls: mediaUrls || [],
      aiAnalysis: aiScan,
      assignedUnits: {
        volunteers: [],
        hospitals: [],
        police: [],
        fire: [],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    incidentsStore.unshift(newIncident);

    // Socket.io Realtime Broadcast
    broadcastEvent('incident:created', newIncident);

    return res.status(201).json({
      message: 'Incident reported successfully and broadcast to emergency response units.',
      incident: newIncident,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Error creating incident.' });
  }
};

export const updateIncident = async (req: Request, res: Response) => {
  const { id } = req.params;
  const index = incidentsStore.findIndex((i) => i._id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Incident not found.' });
  }

  const existing = incidentsStore[index];
  const updated = {
    ...existing,
    ...req.body,
    updatedAt: new Date().toISOString(),
  };

  incidentsStore[index] = updated;

  broadcastEvent('incident:updated', updated);

  return res.json({
    message: 'Incident status updated successfully.',
    incident: updated,
  });
};

export const triggerSOS = async (req: Request, res: Response) => {
  const { lat, lng, address, name, phone, message } = req.body;

  const sosIncident = {
    _id: 'sos_' + Date.now(),
    title: '🚨 EMERGENCY SOS ALERT SIGNAL DISTRESS',
    disasterType: 'Other',
    priority: 'Critical',
    status: 'Reported',
    description: message || 'Citizen triggered instant SOS location broadcast button.',
    victimCount: 1,
    location: {
      lat: Number(lat) || 40.7128,
      lng: Number(lng) || -74.006,
      address: address || 'Current User GPS Satellite Signal',
    },
    reporter: {
      name: name || 'Distress Signal Sender',
      phone: phone || '',
      isAnonymous: false,
    },
    mediaUrls: [],
    aiAnalysis: {
      severityScore: 100,
      confidenceScore: 100,
      recommendedActions: [
        'Dispatch immediate GPS signal tracking ambulance',
        'Alert nearest police & fire units',
        'Establish direct telephone contact link',
      ],
      affectedAreaKm2: 0.5,
      estimatedDamageUSD: 0,
      aiSummary: 'Instant SOS trigger detected. Immediate rescue priority assigned.',
    },
    assignedUnits: { volunteers: [], hospitals: [], police: [], fire: [] },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  incidentsStore.unshift(sosIncident);
  broadcastEvent('emergency:sos', sosIncident);

  return res.status(201).json({
    message: '🚨 SOS Emergency Alert Dispatched to all nearby First Responders!',
    incident: sosIncident,
  });
};
