import React from 'react';

const Greeting: React.FC = () => {
  const now = new Date();
  const hours = now.getHours();

  let text: string;
  let color: string;

  if (hours >= 6 && hours < 12) {
    text = "Good Morning";
    color = "#FFD700"; 
  } else if (hours >= 12 && hours < 18) {
    text = "Good Afternoon";
    color = "#1E90FF";
  } else {
    text = "Good Evening";
    color = "#4B0082";
  }

  const style: React.CSSProperties = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: color,
    padding: '20px'
  };

  return (
    <div style={style}>
      {text}
    </div>
  );
};

export default Greeting;
