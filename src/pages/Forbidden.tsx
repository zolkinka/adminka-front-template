// filepath: /Users/kirillzolkin/WebstormProjects/CRM/adminka-booking-front/src/pages/Forbidden.tsx
import React from 'react';

export const ForbiddenPage: React.FC = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{ background: '#fff', padding: 32, borderRadius: 8, border: '1px solid #e5e7eb', maxWidth: 480 }}>
        <h1 style={{ marginTop: 0, fontSize: 28, marginBottom: 12, color: '#dc2626' }}>403</h1>
        <p style={{ margin: 0, fontSize: 16 }}>Недостаточно прав для просмотра этой страницы.</p>
      </div>
    </div>
  );
};
