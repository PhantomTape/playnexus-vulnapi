import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Results Yet</h3>
          <p>Start a scan to see API vulnerabilities here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.endpoints && (
          <div className="summary-item">
            <strong>Endpoints:</strong> {result.endpoints.length}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities:</strong> {result.vulnerabilities.length}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Vulnerabilities</h3>
            <div className="vulnerabilities-list">
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card glass-card severity-${vuln.severity}`}>
                  <div className="vuln-header">
                    <div className="vuln-type">{vuln.type}</div>
                    <div className={`vuln-severity ${vuln.severity}`}>{vuln.severity.toUpperCase()}</div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">Endpoint:</span>
                      <span className="detail-value">{vuln.method} {vuln.endpoint}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    {vuln.parameter && (
                      <div className="detail-row">
                        <span className="detail-label">Parameter:</span>
                        <span className="detail-value">{vuln.parameter}</span>
                      </div>
                    )}
                    {vuln.payload && (
                      <div className="detail-row">
                        <span className="detail-label">Payload:</span>
                        <span className="detail-value payload-value">{vuln.payload}</span>
                      </div>
                    )}
                    {vuln.cve && (
                      <div className="detail-row">
                        <span className="detail-label">CVE:</span>
                        <span className="detail-value">{vuln.cve}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {result.endpoints && result.endpoints.length > 0 ? (
          <div className="endpoints-section" style={{ marginTop: '30px' }}>
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>API Endpoints</h3>
            <div className="endpoints-list">
              {result.endpoints.map((endpoint: any, index: number) => (
                <div key={index} className="endpoint-card glass-card">
                  <div className="endpoint-header">
                    <div className="endpoint-method">{endpoint.method}</div>
                    <div className="endpoint-path">{endpoint.path}</div>
                  </div>
                  {endpoint.parameters && endpoint.parameters.length > 0 && (
                    <div className="endpoint-params">
                      <strong>Parameters:</strong>
                      <div className="params-list">
                        {endpoint.parameters.map((param: string, pIndex: number) => (
                          <span key={pIndex} className="param-badge">{param}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {endpoint.authentication && (
                    <div className="endpoint-auth">
                      <strong>Authentication:</strong> {endpoint.authentication}
                    </div>
                  )}
                  {endpoint.vulnerabilities && endpoint.vulnerabilities.length > 0 && (
                    <div className="endpoint-vulns">
                      <strong>Vulnerabilities:</strong> {endpoint.vulnerabilities.length}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
