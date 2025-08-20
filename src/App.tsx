import React, { useState } from 'react';
import { useMcp } from 'use-mcp/react';

const MCP_URL = import.meta.env.VITE_MCP_URL || '';

export default function App() {
  const { state, tools, error, callTool } = useMcp({
    url: MCP_URL,
    clientName: 'Custom MCP Client',
    autoReconnect: true,
    debug: true,
    transportType: 'http',
  });
  const [selectedTool, setSelectedTool] = useState<any | null>(null);
  const [params, setParams] = useState<any>({});
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCallTool = async (tool: any) => {
    setLoading(true);
    try {
      const res = await callTool(tool.name, params);
      setResult(res);
    } catch (e) {
      setResult(e);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 700, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 16 }}>Custom MCP Client</h1>
      <div style={{ marginBottom: 24 }}>
        <strong>Connected to:</strong> <code>{MCP_URL}</code>
      </div>
      {error && <div style={{ color: 'red', marginBottom: 16 }}>Error: {typeof error === 'string' ? error : JSON.stringify(error)}</div>}
      <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Available Tools</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tools && tools.length > 0 ? tools.map((tool: any) => (
          <li key={tool.name} style={{ margin: '16px 0', padding: 16, border: '1px solid #ddd', borderRadius: 8, background: '#f9f9f9' }}>
            <div style={{ fontWeight: 600 }}>{tool.name} <span style={{ color: '#888', fontSize: 12 }}>({tool.type || tool.method || 'N/A'})</span></div>
            <div style={{ color: '#555', marginBottom: 8 }}>{tool.description}</div>
            {tool.parameters && tool.parameters.length > 0 && (
              <div style={{ marginBottom: 8 }}>
                <strong>Parameters:</strong>
                <ul style={{ paddingLeft: 20 }}>
                  {tool.parameters.map((param: any) => (
                    <li key={param.name}>
                      <label>
                        {param.name} {param.required && <span style={{ color: 'red' }}>*</span>}
                        <input
                          style={{ marginLeft: 8 }}
                          type="text"
                          value={params[param.name] || ''}
                          onChange={e => setParams({ ...params, [param.name]: e.target.value })}
                        />
                        {param.type && <span style={{ color: '#888', marginLeft: 8 }}>({param.type})</span>}
                        {param.description && <span style={{ color: '#888', marginLeft: 8 }}>- {param.description}</span>}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button onClick={() => { setSelectedTool(tool); handleCallTool(tool); }} disabled={loading} style={{ padding: '8px 16px', background: '#10b981', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>
              {loading && selectedTool?.name === tool.name ? 'Running...' : 'Call Tool'}
            </button>
          </li>
        )) : <li>No tools available.</li>}
      </ul>
      {result && (
        <div style={{ marginTop: 32 }}>
          <h3>Result</h3>
          <pre style={{ background: '#222', color: '#fff', padding: 16, borderRadius: 8, overflowX: 'auto' }}>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
