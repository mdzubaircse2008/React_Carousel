
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "https://picsum.photos/id/1015/700/400",
    "https://picsum.photos/id/1018/700/400",
    "https://picsum.photos/id/1020/700/400"
  ];

  const [index, setIndex] = useState(0);

  function next() {
    setIndex((index + 1) % images.length);
  }

  function previous() {
    setIndex((index - 1 + images.length) % images.length);
  }

  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <div className="container">
      <h1>Image Carousel</h1>

      <div className="carousel">
        <button onClick={previous}>❮</button>

        <img src={images[index]} alt="Slide" />

        <button onClick={next}>❯</button>
      </div>

      <p>Image {index + 1} of {images.length}</p>
    </div>
  );
}

export default App;
