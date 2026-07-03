import { useState } from 'react';
import { episodeList } from './data';
import './index.css';

function EpisodeList({ episodes, selectedId, onSelect }) {
  return (
    <div className="episode-list">
      <h2>Episodes</h2>
      <ul>
        {episodes.map((episode) => (
          <li key={episode.id}
            className={selectedId === episode.id ? 'selected' : ''}
            onClick={() => onSelect(episode.id)}
          >
            {episode.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

function EpisodeDetails({ episode }) {
  if (!episode) return null;

  return (
    <div className="episode-details">
      <h2>Episode Details</h2>
      <p><strong>Episode Number:</strong> {episode.id}</p>
      <p><strong>Title:</strong> {episode.title}</p>
      <p><strong>Description:</strong> {episode.description}</p>
    </div>
  );
}

function App() {
  const [episodes] = useState(episodeList);     //full list of episodes
  const [selectedId, setSelectedId] = useState(null);     //currently selected episode id
    return (
    <div className="app">
      <h1>My Favorite Episodes</h1>
      
      <div className="main-content">
        <EpisodeList 
          episodes={episodes}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        
        <div className="details-panel">
          {selectedId ? (
            <EpisodeDetails episode={episodes.find(ep => ep.id === selectedId)} 
            />
          ) : (
            <p className="no-selection">
              Select an episode from the list to see more details!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;