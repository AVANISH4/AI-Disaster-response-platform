import { Request, Response } from 'express';
import { initialResources } from '../config/inMemoryDb';
import { broadcastEvent } from '../services/socketService';

let resourcesStore = [...initialResources];

export const getResources = async (req: Request, res: Response) => {
  const { category, status } = req.query;
  let result = [...resourcesStore];

  if (category) {
    result = result.filter((r) => r.category.toLowerCase() === String(category).toLowerCase());
  }
  if (status) {
    result = result.filter((r) => r.status.toLowerCase() === String(status).toLowerCase());
  }

  return res.json({
    count: result.length,
    resources: result,
  });
};

export const addResource = async (req: Request, res: Response) => {
  const { name, category, quantity, unit, minThreshold, location, supplier } = req.body;

  const qty = Number(quantity) || 0;
  const minT = Number(minThreshold) || 100;
  let status: 'Surplus' | 'Adequate' | 'Low' | 'Critical' = 'Adequate';
  if (qty < minT * 0.3) status = 'Critical';
  else if (qty < minT) status = 'Low';
  else if (qty > minT * 3) status = 'Surplus';

  const newRes = {
    _id: 'res_' + Date.now(),
    name: name || `${category} Stock Supply`,
    category: category || 'Food',
    quantity: qty,
    unit: unit || 'units',
    minThreshold: minT,
    location: location || { name: 'Central Depot Hub', lat: 40.72, lng: -73.98 },
    supplier: supplier || 'Relief Supply NGO',
    status,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  resourcesStore.unshift(newRes);
  broadcastEvent('resource:updated', newRes);

  return res.status(201).json({
    message: 'Resource stock added to inventory.',
    resource: newRes,
  });
};

export const updateResource = async (req: Request, res: Response) => {
  const { id } = req.params;
  const index = resourcesStore.findIndex((r) => r._id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Resource item not found.' });
  }

  const existing = resourcesStore[index];
  const updated = {
    ...existing,
    ...req.body,
    updatedAt: new Date().toISOString(),
  };

  resourcesStore[index] = updated;
  broadcastEvent('resource:updated', updated);

  return res.json({
    message: 'Resource item updated.',
    resource: updated,
  });
};
