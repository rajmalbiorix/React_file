import React, { useState } from "react";

function EmailForm() {
  const [email, setEmail] = useState("example@example.com");

  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <p>Your email: {email}</p>
    </div>
  );
}

export default EmailForm;