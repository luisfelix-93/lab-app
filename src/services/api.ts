import type { Lab, Track, LabDetailsResponse } from '../types';

const API_BASE_URL = '/api/v1';

// API Service
export const api = {
    // Tracks
    getTracks: async (): Promise<Track[]> => {
        const response = await fetch(`${API_BASE_URL}/tracks`);
        if (!response.ok) throw new Error('Failed to fetch tracks');
        return response.json();
    },

    getTrackById: async (id: string): Promise<Track | undefined> => {
        // Composed method since API docs don't specify GET /tracks/:id
        try {
            const [tracks, labs] = await Promise.all([
                api.getTracks(),
                api.getLabs()
            ]);

            const track = tracks.find(t => t.id === id);
            if (track) {
                track.labs = labs.filter(l => l.track_id === id)
                    .sort((a, b) => (a.lab_order || 0) - (b.lab_order || 0));
            }
            return track;
        } catch (error) {
            console.error("Error fetching track details:", error);
            return undefined;
        }
    },

    createTrack: async (track: Omit<Track, 'id' | 'created_at'>): Promise<Track> => {
        const response = await fetch(`${API_BASE_URL}/tracks`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(track)
        });
        if (!response.ok) throw new Error('Failed to create track');
        return response.json();
    },

    updateTrack: async (id: string, track: Partial<Omit<Track, 'id' | 'created_at'>>): Promise<Track> => {
        const response = await fetch(`${API_BASE_URL}/tracks/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(track)
        });
        if (!response.ok) throw new Error('Failed to update track');
        return response.json();
    },

    deleteTrack: async (id: string): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/tracks/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete track');
    },

    // Labs
    getLabs: async (): Promise<Lab[]> => {
        const response = await fetch(`${API_BASE_URL}/labs`);
        if (!response.ok) throw new Error('Failed to fetch labs');
        return response.json();
    },

    getLabById: async (id: string): Promise<LabDetailsResponse> => {
        const response = await fetch(`${API_BASE_URL}/labs/${id}`);
        if (!response.ok) throw new Error('Failed to fetch lab details');
        return response.json();
    },

    createLab: async (lab: Omit<Lab, 'id' | 'created_at'>): Promise<Lab> => {
        const response = await fetch(`${API_BASE_URL}/labs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lab)
        });
        if (!response.ok) throw new Error('Failed to create lab');
        return response.json();
    },

    updateLab: async (id: string, lab: Partial<Omit<Lab, 'id' | 'created_at'>>): Promise<Lab> => {
        const response = await fetch(`${API_BASE_URL}/labs/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lab)
        });
        if (!response.ok) throw new Error('Failed to update lab');
        return response.json();
    },

    deleteLab: async (id: string): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/labs/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete lab');
    }
};
