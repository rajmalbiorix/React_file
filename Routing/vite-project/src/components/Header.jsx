import React from 'react';

const Header = () => {
  const headerStyle = {
    backgroundColor: '#f0f0f0',
    padding: '20px',
    textAlign: 'center',
    borderBottom: '2px solid #ccc'
  };

  const titleStyle = {
    fontSize: '24px',
    color: '#333',
    margin: 0
  };

  const subtitleStyle = {
    fontSize: '16px',
    color: '#777',
    marginTop: '5px'
  };

  return (
    <header style={headerStyle}>
      <h1 style={titleStyle}>My Website</h1>
      <p style={subtitleStyle}>Welcome to my header component</p>
    </header>
  );
};

export default Header;
