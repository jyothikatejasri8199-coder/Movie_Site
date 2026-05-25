import React from 'react'
import "./styles/MovieCard.css";
const MovieCard = ({ movie, openModal }) => {
  return (
    
      <div  className="movie-card" key={movie.id} onClick={() => openModal(movie)}>
            <img src={movie.poster} alt=""/>
            <h2>{movie.title}</h2>
            <p>Rating: {movie.rating}</p>
          </div>
    
  );
};

export default MovieCard

// import React, { useState } from 'react';
// // import TrailerModal from './TrailerModal'; 

// const MovieDetails = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   // Mock movie data - replace this with your API data (e.g., from TMDB)
//   const movie = {
//     title: "The Dark Knight",
//     description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
//     trailerUrl: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
//     poster: "https://via.placeholder.com/300x450" 
//   };

//   return (
//     <div style={{ padding: '40px', color: '#fff', backgroundColor: '#141414', minHeight: '100vh' }}>
//       <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
//         <img src={movie.poster} alt={movie.title} style={{ borderRadius: '8px' }} />
        
//         <div>
//           <h1>{movie.title}</h1>
//           <p style={{ maxWidth: '600px', margin: '20px 0', lineHeight: '1.6' }}>{movie.description}</p>
          
//           <button 
//             onClick={() => setIsModalOpen(true)}
//             style={{
//               padding: '12px 24px',
//               fontSize: '16px',
//               fontWeight: 'bold',
//               backgroundColor: '#e50914', /* Netflix Red */
//               color: 'white',
//               border: 'none',
//               borderRadius: '4px',
//               cursor: 'pointer'
//             }}
//           >
//             ▶ Watch Trailer
//           </button>
//         </div>
//       </div>

//       {/* Trailer Modal integration */}
//       <TrailerModal 
//         isOpen={isModalOpen} 
//         onClose={() => setIsModalOpen(false)} 
//         videoUrl={movie.trailerUrl} 
//       />
//     </div>
//   );
// };

// export default MovieDetails;
