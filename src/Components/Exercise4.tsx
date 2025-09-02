import React, { useState, useEffect } from 'react';

export default function PageTitle() {
  const [username, setUsername] = useState('');

  useEffect(() => {
    document.title = username ? `Welcome, ${username}` : 'React App';
  }, [username]);

  return (
    <div>
        <h2>Bai 4</h2>
      <h2>Page Title Component</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
    </div>
  );
}
