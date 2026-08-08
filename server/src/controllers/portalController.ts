import { Request, Response } from 'express';
import {
  initialHospitals,
  initialVolunteers,
  initialShelters,
  initialPolice,
  initialFire,
} from '../config/inMemoryDb';
import { broadcastEvent } from '../services/socketService';

let hospitalsStore = [...initialHospitals];
let volunteersStore = [...initialVolunteers];
let sheltersStore = [...initialShelters];
let policeStore = [...initialPolice];
let fireStore = [...initialFire];

export const getHospitals = async (req: Request, res: Response) => {
  return res.json(hospitalsStore);
};

export const updateHospital = async (req: Request, res: Response) => {
  const { id } = req.params;
  const idx = hospitalsStore.findIndex((h) => h._id === id);
  if (idx === -1) return res.status(404).json({ message: 'Hospital not found.' });

  hospitalsStore[idx] = { ...hospitalsStore[idx], ...req.body };
  broadcastEvent('hospital:updated', hospitalsStore[idx]);
  return res.json(hospitalsStore[idx]);
};

export const getVolunteers = async (req: Request, res: Response) => {
  return res.json(volunteersStore);
};

export const updateVolunteer = async (req: Request, res: Response) => {
  const { id } = req.params;
  const idx = volunteersStore.findIndex((v) => v._id === id);
  if (idx === -1) return res.status(404).json({ message: 'Volunteer not found.' });

  volunteersStore[idx] = { ...volunteersStore[idx], ...req.body };
  broadcastEvent('volunteer:updated', volunteersStore[idx]);
  return res.json(volunteersStore[idx]);
};

export const getShelters = async (req: Request, res: Response) => {
  return res.json(sheltersStore);
};

export const updateShelter = async (req: Request, res: Response) => {
  const { id } = req.params;
  const idx = sheltersStore.findIndex((s) => s._id === id);
  if (idx === -1) return res.status(404).json({ message: 'Shelter not found.' });

  sheltersStore[idx] = { ...sheltersStore[idx], ...req.body };
  broadcastEvent('shelter:updated', sheltersStore[idx]);
  return res.json(sheltersStore[idx]);
};

export const getPoliceStations = async (req: Request, res: Response) => {
  return res.json(policeStore);
};

export const getFireStations = async (req: Request, res: Response) => {
  return res.json(fireStore);
};
