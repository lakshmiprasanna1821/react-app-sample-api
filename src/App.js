import { useEffect, useState } from 'react';

export default function App() {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const resp = await fetch('https://api.sampleapis.com/baseball/hitsSingleSeason');
      const json = await resp.json();
      setData(json);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <h1>Baseball - Most Hits in a Single Season</h1>
      {data.map((player) => (
        <div key={player.id}>
          <h2>{player.Player}</h2>
          <p>Hits: {player.Hits}</p>
          <p>Year: {player.Year}</p>
          <p>Team: {player.Team}</p>
        </div>
      ))}
    </div>
  );
}

