import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const array1 = [
    {
      id: 1,
      src: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGhkaDVscWt1enluaGdsdzdmZm90c2J4a3JmeTBqMDhuOGVqNG1qdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/eJS4WUQ7MkNKx3qxPN/giphy.gif",
    },
    {
      id: 2,
      src: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGhkaDVscWt1enluaGdsdzdmZm90c2J4a3JmeTBqMDhuOGVqNG1qdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/lPoxtQlcX30doRbHTN/giphy.gif",
    },
    {
      id: 3,
      src: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGhkaDVscWt1enluaGdsdzdmZm90c2J4a3JmeTBqMDhuOGVqNG1qdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/VbawWIGNtKYwOFXF7U/giphy.gif",
    },
    {
      id: 4,
      src: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGhkaDVscWt1enluaGdsdzdmZm90c2J4a3JmeTBqMDhuOGVqNG1qdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/XF3lU8cWrv4JcUeEmM/giphy.gif",
    },
    {
      id: 5,
      src: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGhkaDVscWt1enluaGdsdzdmZm90c2J4a3JmeTBqMDhuOGVqNG1qdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/mGK1g88HZRa2FlKGbz/giphy.gif",
    },
    {
      id: 6,
      src: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGhkaDVscWt1enluaGdsdzdmZm90c2J4a3JmeTBqMDhuOGVqNG1qdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/hrF4obGsY21XDcRuO9/giphy.gif",
    },
    {
      id: 7,
      src: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGhkaDVscWt1enluaGdsdzdmZm90c2J4a3JmeTBqMDhuOGVqNG1qdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/W0c3xcZ3F1d0EYYb0f/giphy.gif",
    },
    {
      id: 8,
      src: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3c29zdTNjeG01cHljdmE1bXhvcGJhdnFucGtwaWV1MDdsbzJxMGs1bSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/JSvgjnJawWYqZJGsVU/giphy.gif",
    },
    {
      id: 9,
      src: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NmZ1dDY2ODEzbHVrejh4dzhhcmU4bTVtM251aG02ZWZoZmsxMXdlYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/jmSVCRQC3GonPcLktb/giphy.gif",
    },
    // {
    //   id: 10,
    //   src: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NmZ1dDY2ODEzbHVrejh4dzhhcmU4bTVtM251aG02ZWZoZmsxMXdlYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/XGhTPVMgzLv7s2TOE6/giphy.gif",
    // },
  ];

  function shuffleGallery(arr) {
    const a = [...arr];
    for (let i = 0; i <= a.length - 1; i++) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const [shuffledGallery, setShuffledGallery] = useState([]);

  const [firstId, setFirstId] = useState(null);
  const [secondId, setSecondId] = useState(null);
  const [point, setPoint] = useState(0);

  const [clickHappened, setClickHappened] = useState(false);

  useEffect(() => {
    setShuffledGallery(shuffleGallery(array1));
    console.log("firstRender");
  }, [clickHappened]);

  function handleSelectId(id) {
    if (firstId === null) {
      setFirstId(id);
      return;
    }
    if (secondId === null) {
      setSecondId(id);
    }
  }

  useEffect(() => {
    if (firstId !== null && secondId !== null) {
      if (firstId === secondId) {
        console.log("match");
        setPoint(point + 1);
      } else {
        alert("Oops no match, You failed");
        setPoint(0);
      }
      setFirstId(null);
      setSecondId(null);
    }
  }, [firstId, secondId]);

  console.log(firstId, secondId);

  return (
    <div className="App">
      <nav>
        <h1>Random Gif Gallery</h1>
      </nav>
      <h1>Point : {point}</h1>
      {shuffledGallery.map((item) => (
        <img
          key={item.id}
          src={item.src}
          alt={`gif-${item.id}`}
          onClick={() => {
            setClickHappened((prev) => !prev);
            handleSelectId(item.id);
          }}
        />
      ))}
    </div>
  );
}

export default App;
