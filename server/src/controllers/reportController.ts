import { Request, Response } from 'express';
import { initialIncidents } from '../config/inMemoryDb';

export const getReportsSummary = async (req: Request, res: Response) => {
  const timeframe = req.query.timeframe || 'daily';
  return res.json({
    timeframe,
    generatedAt: new Date().toISOString(),
    totalIncidentsReported: 142,
    resolvedIncidents: 118,
    activeIncidents: 24,
    criticalCases: 4,
    livesSavedCount: 1890,
    averageResponseTimeMinutes: 11.4,
    resourcesDistributed: {
      waterLiters: 45000,
      foodMeals: 18500,
      medicalKits: 1200,
    },
    incidentTypesDistribution: [
      { type: 'Flood', count: 48 },
      { type: 'Fire', count: 32 },
      { type: 'Earthquake', count: 22 },
      { type: 'Chemical Leak', count: 14 },
      { type: 'Cyclone', count: 18 },
      { type: 'Other', count: 8 },
    ],
  });
};

export const exportReportCSV = async (req: Request, res: Response) => {
  const header = 'IncidentID,Title,Type,Priority,Status,Victims,Address,CreatedDate\n';
  const rows = initialIncidents
    .map(
      (i) =>
        `"${i._id}","${i.title.replace(/"/g, '""')}","${i.disasterType}","${i.priority}","${i.status}",${i.victimCount},"${i.location.address.replace(/"/g, '""')}","${i.createdAt}"`
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="RescueSphere_Incident_Report.csv"');
  return res.send(header + rows);
};
