// File: src/components/communication/DailySnapshot.tsx

import React from 'react';
import './DailySnapshot.css'; // We will create this CSS file next

// Define a type for the component's props for good TypeScript practice
type DailySnapshotProps = {
  studentName: string;
  date: string;
};

const DailySnapshot: React.FC<DailySnapshotProps> = ({ studentName, date }) => {
  return (
    <div className="snapshot-container">
      <h2 className="snapshot-title">Daily Snapshot</h2>
      <div className="snapshot-header">
        <p><strong>Student:</strong> {studentName}</p>
        <p><strong>Date:</strong> {date}</p>
      </div>
      <div className="snapshot-body">
        <p>Today's highlights and teacher notes will appear here.</p>
      </div>
    </div>
  );
};

export default DailySnapshot;