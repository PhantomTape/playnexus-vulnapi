export interface VulnAPIResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: VulnAPIVulnerability[];
  endpoints: VulnAPIEndpoint[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface VulnAPIVulnerability {
  id: string;
  type: string;
  endpoint: string;
  method: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  parameter?: string;
  payload?: string;
  cve?: string;
  timestamp: Date;
}

export interface VulnAPIEndpoint {
  path: string;
  method: string;
  parameters: string[];
  authentication?: string;
  vulnerabilities: string[];
  timestamp: Date;
}

export interface VulnAPIOptions {
  target: string;
  apiKey?: string;
  token?: string;
  headers?: string;
  methods?: string[];
  timeout?: number;
  verbose?: boolean;
}

