import React, { useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ImageCard from './components/ImageCard';

function App() {
  const [images, setImages] = useState([]);

  const searchImages = async (query) => {
    try {
      const response = await axios.get(
        `https://api.shutterstock.com/v2/images/search?query=${query}&per_page=12`,
        {
          headers: {
            Authorization: 'Bearer YOUR_SHUTTERSTOCK_TOKEN_HERE'
          }
        }
      );
      setImages(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <Header />
      <SearchBar onSearch={searchImages} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px' }}>
        {images.map((img) => (
          <ImageCard key={img.id} img={img} />
        ))}
      </div>
    </div>
  );
}

export default App;
