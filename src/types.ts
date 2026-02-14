export type LabType = 'terraform' | 'ansible' | 'linux' | 'docker' | 'kubernetes' | 'github-actions';
export type LabStatus = 'in_progress' | 'completed';

export interface Lab {
  id: string;
  title: string;
  type: LabType;
  instructions: string;
  initial_code: string;
  created_at: string;
  track_id?: string;
  lab_order?: number;
}

export interface Track {
  id: string;
  title: string;
  description: string;
  created_at: string;
  labs?: Lab[]; // Labs included in this track
}

export interface Workspace {
  id: string;
  lab_id: string;
  user_code: string;
  status?: LabStatus; // Added status field
  updated_at: string;
}

export interface LabDetailsResponse {
  lab: Lab;
  workspace: Workspace;
  track?: Track;
}

export interface ServerMessage {
  type: 'log' | 'error' | 'complete';
  payload: string;
}

export interface ClientMessage {
  action: 'execute' | 'validate';
  user_code?: string;
}