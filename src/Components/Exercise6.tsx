import React, { useState, useRef, useEffect } from 'react';

export default function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div>
        <h2>Bai 6</h2>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      {isOpen && (
        <div className="modal">
          <input ref={inputRef} type="text" placeholder="Type here..." />
          <button onClick={() => setIsOpen(false)}>Close Modal</button>
        </div>
      )}
    </div>
  );
}
