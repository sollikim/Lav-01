import React from 'react';

const ProfileCard: React.FC = () => {
  
  const user = {
    name: "Иван Иванов",
    bio: "Frontend разработчик в обучении. Люблю React и чистый код.",
    imageUrl: "https://via.placeholder.com/150"
  };

  const cardStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center',
    maxWidth: '300px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  };

  const imageStyle: React.CSSProperties = {
    borderRadius: '50%',
    width: '150px',
    height: '150px',
    objectFit: 'cover'
  };

  return (
    <div style={cardStyle}>
      <img src={user.imageUrl} alt={user.name} style={imageStyle} />
      <h2>{user.name}</h2>
      <p>{user.bio}</p>
      <button style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Связаться
      </button>
    </div>
  );
};

export default ProfileCard;

