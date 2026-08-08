import { Request, Response } from 'express';
import { geminiService } from '../services/geminiService';

export const analyzeMedia = async (req: Request, res: Response) => {
  try {
    const { description } = req.body;
    const file = req.file;

    let buffer: Buffer | undefined = undefined;
    let mimeType: string | undefined = undefined;

    if (file) {
      buffer = file.buffer;
      mimeType = file.mimetype;
    }

    const result = await geminiService.analyzeDisasterMedia(
      description || 'Disaster media photo uploaded for AI assessment.',
      buffer,
      mimeType
    );

    return res.json({
      success: true,
      analysis: result,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'AI media analysis error.' });
  }
};

export const chatbotQuery = async (req: Request, res: Response) => {
  try {
    const { query, lang } = req.body;
    if (!query) {
      return res.status(400).json({ message: 'Query string is required.' });
    }

    const answer = await geminiService.getEmergencyChatbotResponse(query, lang || 'en');
    return res.json({
      query,
      answer,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Chatbot service error.' });
  }
};

export const getAIPredictions = async (req: Request, res: Response) => {
  return res.json({
    timestamp: new Date().toISOString(),
    floodRisk: {
      riskLevel: 'High',
      probability: 88,
      predictedRainfallMm: 145,
      impactZones: ['Downtown Sector 4', 'Riverbed South', 'Harbor Docks'],
      timelineHours: 24,
    },
    fireSpreadVector: {
      riskLevel: 'Critical',
      windSpeedKmH: 42,
      windDirection: 'North-East',
      estimatedSpreadRateKmH: 3.5,
      highRiskStructures: 140,
    },
    earthquakeAftershock: {
      riskLevel: 'Medium',
      probability: 45,
      expectedMagnitude: 4.8,
      vulnerableInfrastructure: ['Bay Expressway Bridge', 'Industrial Water Dam'],
    },
    resourceDemandForecast: [
      { category: 'Water', currentStock: 14500, projectedDemand72h: 22000, deficit: 7500, unit: 'Liters' },
      { category: 'Blood Units (O-)', currentStock: 32, projectedDemand72h: 90, deficit: 58, unit: 'Pints' },
      { category: 'Medical Trauma Kits', currentStock: 650, projectedDemand72h: 800, deficit: 150, unit: 'Kits' },
    ],
  });
};
