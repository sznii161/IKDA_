import React from 'react';
import { BiasItem, BiasSeverity } from './types';

const SEVERITY_LABEL: Record<BiasSeverity, string> = { low: '낮음', medium: '중간', high: '높음' };
const SEVERITY_COLOR: Record<BiasSeverity, string> = {
  low: '#27ae60', medium: '#f39c12', high: '#e74c3c'
};

interface Props { item: BiasItem; }

export default function BiasCard({ item }: Props) {
  const color = SEVERITY_COLOR[item.severity];
  return (
    <div style={{
      border: '1.5px solid #eee', borderRadius: 12, padding: '18px 20px',
      background: '#fff', transition: 'box-shadow 0.2s'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontWeight: 700, fontSize: '1rem' }}>{item.label}</span>
        <span style={{
          fontSize: '0.78rem', fontWeight: 700, color,
          border: `1.5px solid ${color}`, borderRadius: 99, padding: '2px 10px'
        }}>
          {SEVERITY_LABEL[item.severity]}
        </span>
      </div>
      <blockquote style={{
        fontSize: '0.88rem', color: '#555', borderLeft: '3px solid #6c63ff',
        paddingLeft: 12, margin: '10px 0', fontStyle: 'italic', lineHeight: 1.6, wordBreak: 'break-all'
      }}>
        "{item.quote}"
      </blockquote>
      <p style={{ fontSize: '0.88rem', color: '#555', lineHeight: 1.6 }}>{item.explanation}</p>
    </div>
  );
}
