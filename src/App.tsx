// File: src/App.tsx

import React from 'react';
import DailySnapshot from './components/communication/DailySnapshot.tsx'; // Ensure extension is here if needed
import MessageBox from './components/communication/MessageBox.tsx';     // Import the new component (add .tsx if you needed it before)

function App() {
  const studentName = "Charlie";
  const today = new Date().toLocaleDateString();

  return (
    <div className="App">
      <header className="App-header">
        <h1>Bloom Roots</h1>
      </header>
      <main>
        <DailySnapshot studentName={studentName} date={today} />
        <MessageBox />
      </main>
    </div>
  );
}

export default App;