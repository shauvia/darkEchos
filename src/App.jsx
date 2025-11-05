import { useState } from "react";
import { episodeList } from "./data";

function EpisodeDetail({ oneEpisode }) {
  // function isEmptyObject(obj) {
  //   return (
  //     typeof obj === "object" &&
  //     obj?.constructor === Object &&
  //     Object.keys(obj).length === 0
  //   );
  // }

  if (
    typeof oneEpisode !== "object" ||
    oneEpisode === null ||
    Object.keys(oneEpisode).length === 0
  ) {
    return (
      <section className="details">
        <h2>This is one scary episode just for you</h2>
        <p>Select one beautiful episode</p>
      </section>
    );
  }
  return (
    <section className="details">
      <h2>Episode {oneEpisode.id}</h2>
      <h3>{oneEpisode.title}</h3>
      <p>{oneEpisode.description}</p>
    </section>
  );
}

function EpisodeMenu({ onSelect, allEpisodes }) {
  return (
    <section className="menu">
      <h2>Episodes</h2>
      <ul className="menu">
        {allEpisodes.map((episode) => (
          <li key={episode.id} onClick={() => onSelect(episode)}>
            {episode.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState({});

  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <EpisodeMenu onSelect={setSelectedEpisode} allEpisodes={episodes} />
        <EpisodeDetail oneEpisode={selectedEpisode} />
      </main>
    </>
  );
}
