import React from 'react';
import Card from './Card';

function App() {
  return (
    <div>
      <Card>
        <h2>Welcome</h2>
        <p>This is the welcome message inside a card.</p>
      </Card>

      <Card>
        <h2>About</h2>
        <p>This card contains information about us.</p>
      </Card>

      <Card>
        <button>Click Me</button>
      </Card>
    </div>
  );
}

export default App;
