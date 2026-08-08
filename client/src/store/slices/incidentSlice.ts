import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Incident } from '../../types';

interface IncidentState {
  incidents: Incident[];
  activeIncident: Incident | null;
  loading: boolean;
  filterType: string;
  filterPriority: string;
}

const initialState: IncidentState = {
  incidents: [],
  activeIncident: null,
  loading: false,
  filterType: 'ALL',
  filterPriority: 'ALL',
};

const incidentSlice = createSlice({
  name: 'incidents',
  initialState,
  reducers: {
    setIncidents: (state, action: PayloadAction<Incident[]>) => {
      state.incidents = action.payload;
    },
    addIncident: (state, action: PayloadAction<Incident>) => {
      state.incidents.unshift(action.payload);
    },
    updateIncidentInStore: (state, action: PayloadAction<Incident>) => {
      const idx = state.incidents.findIndex((i) => i._id === action.payload._id);
      if (idx !== -1) {
        state.incidents[idx] = action.payload;
      } else {
        state.incidents.unshift(action.payload);
      }
    },
    setActiveIncident: (state, action: PayloadAction<Incident | null>) => {
      state.activeIncident = action.payload;
    },
    setFilterType: (state, action: PayloadAction<string>) => {
      state.filterType = action.payload;
    },
    setFilterPriority: (state, action: PayloadAction<string>) => {
      state.filterPriority = action.payload;
    },
  },
});

export const {
  setIncidents,
  addIncident,
  updateIncidentInStore,
  setActiveIncident,
  setFilterType,
  setFilterPriority,
} = incidentSlice.actions;

export default incidentSlice.reducer;
