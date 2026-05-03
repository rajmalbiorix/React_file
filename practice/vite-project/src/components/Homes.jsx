import { useRef, useState } from 'react';

export default function SubmitForm() {
  const inputRef = useRef(null);
  const [message, setMessage] = useState('');

  function handleSubmit() {
    if (inputRef.current) {
      setMessage(`Form submitted with: ${inputRef.current.value}`);
      inputRef.current.blur(); // Remove focus from input after submitting
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter something"
        style={{ padding: '10px', marginBottom: '10px' }}
      />
      <button onClick={handleSubmit}>Submit</button>
      {message && <p>{message}</p>}
    </div>
  );
}
