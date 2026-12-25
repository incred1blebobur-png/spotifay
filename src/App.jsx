import React, { useState, useRef, useEffect } from "react";
import "./index.css";

const songs = [
  {
    id: 1,
    title: "Midnight Dreams",
    artist: "Alex Morgan",
    category: "Chill",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Summer Vibes",
    artist: "DJ Sky",
    category: "Pop",
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Night City",
    artist: "Dark Wave",
    category: "Electronic",
    cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: 4,
    title: "Ocean Eyes",
    artist: "Luna",
    category: "Chill",
    cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    id: 5,
    title: "Electric Heart",
    artist: "Neon",
    category: "Electronic",
    cover: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: 6,
    title: "Golden Hour",
    artist: "James",
    category: "Pop",
    cover: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  },
];

function App() {
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);

  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume / 100;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.addEventListener("timeupdate", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, [volume]);

  const playSong = async (song) => {
    if (currentSong.id === song.id) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    setCurrentSong(song);
    setIsPlaying(true);
    setProgress(0);

    setTimeout(async () => {
      try {
        await audioRef.current.play();
      } catch {
        setIsPlaying(false);
      }
    }, 100);
  };

  const nextSong = () => {
    const index = songs.findIndex((s) => s.id === currentSong.id);
    const next = songs[(index + 1) % songs.length];
    setCurrentSong(next);
    setProgress(0);
    setIsPlaying(true);
  };

  const previousSong = () => {
    const index = songs.findIndex((s) => s.id === currentSong.id);
    const previous = songs[(index - 1 + songs.length) % songs.length];
    setCurrentSong(previous);
    setProgress(0);
    setIsPlaying(true);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filteredSongs = songs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || song.category === category;

    return matchesSearch && matchesCategory;
  });

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <div className="app">
      <audio
        ref={audioRef}
        src={currentSong.audio}
        onEnded={nextSong}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h1 className="logo">
          ♫ Spotify<span>X</span>
        </h1>

        <div className="menu">
          <p className="menu-title">MENU</p>

          <button className="menu-item active">
            <span>⌂</span> Home
          </button>

          <button className="menu-item">
            <span>⌕</span> Explore
          </button>

          <button className="menu-item">
            <span>◉</span> Radio
          </button>
        </div>

        <div className="menu">
          <p className="menu-title">YOUR LIBRARY</p>

          <button className="menu-item">
            <span>♫</span> My Music
          </button>

          <button className="menu-item">
            <span>♥</span> Favorites
            <span className="count">{favorites.length}</span>
          </button>

          <button className="menu-item">
            <span>▤</span> Playlists
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <strong>User</strong>
              <small>Free Account</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <div className="arrows">
            <button>‹</button>
            <button>›</button>
          </div>

          <input
            className="search"
            placeholder="⌕  Search songs, artists..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="premium">Explore Premium</button>
        </header>

        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <span className="tag">YOUR MUSIC WORLD</span>
            <h2>
              Music for
              <br />
              every moment.
            </h2>
            <p>Discover new sounds. Feel every beat.</p>

            <button className="hero-button" onClick={() => playSong(songs[0])}>
              ▶ Listen Now
            </button>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="music-section">
          <div className="section-header">
            <div>
              <h2>Discover Music</h2>
              <p>Find your next favorite song.</p>
            </div>
          </div>

          <div className="categories">
            {["All", "Pop", "Chill", "Electronic"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={
                  category === cat ? "category active-cat" : "category"
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* SONGS */}
          <div className="songs-grid">
            {filteredSongs.map((song) => (
              <div className="song-card" key={song.id}>
                <div className="cover-wrap">
                  <img src={song.cover} alt={song.title} />

                  <button className="card-play" onClick={() => playSong(song)}>
                    {currentSong.id === song.id && isPlaying ? "Ⅱ" : "▶"}
                  </button>
                </div>

                <div className="song-info">
                  <div>
                    <h3>{song.title}</h3>
                    <p>{song.artist}</p>
                  </div>

                  <button
                    className="favorite"
                    onClick={() => toggleFavorite(song.id)}
                  >
                    {favorites.includes(song.id) ? "♥" : "♡"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredSongs.length === 0 && (
            <p className="empty">No songs found. Try another search.</p>
          )}
        </section>

        {/* PLAYLIST */}
        <section className="music-section">
          <h2>Recently Played</h2>

          <div className="track-list">
            {songs.slice(0, 4).map((song, index) => (
              <div className="track" key={song.id}>
                <span className="track-number">{index + 1}</span>
                <img src={song.cover} alt="" />
                <div className="track-name">
                  <strong>{song.title}</strong>
                  <small>{song.artist}</small>
                </div>
                <span className="track-category">{song.category}</span>

                <button onClick={() => playSong(song)}>
                  {currentSong.id === song.id && isPlaying ? "Ⅱ" : "▶"}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* PLAYER */}
      <footer className="player">
        <div className="now-playing">
          <img src={currentSong.cover} alt="" />
          <div>
            <strong>{currentSong.title}</strong>
            <small>{currentSong.artist}</small>
          </div>
          <button
            className="favorite"
            onClick={() => toggleFavorite(currentSong.id)}
          >
            {favorites.includes(currentSong.id) ? "♥" : "♡"}
          </button>
        </div>

        <div className="player-center">
          <div className="controls">
            <button onClick={previousSong}>⏮</button>
            <button className="main-play" onClick={() => playSong(currentSong)}>
              {isPlaying ? "Ⅱ" : "▶"}
            </button>
            <button onClick={nextSong}>⏭</button>
          </div>

          <div className="progress-area">
            <span>
              {formatTime(((audioRef.current?.duration || 0) * progress) / 100)}
            </span>

            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => {
                if (audioRef.current?.duration) {
                  audioRef.current.currentTime =
                    (Number(e.target.value) / 100) * audioRef.current.duration;
                }
              }}
            />

            <span>{formatTime(audioRef.current?.duration || 0)}</span>
          </div>
        </div>

        <div className="volume">
          <span>🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>
      </footer>
    </div>
  );
}

export default App;
