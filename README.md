# Ex05 Image Carousel
## Date: 09/12/2026
## Nmae: Mohammed Zubair R
## Reg No: 212225040252

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.jsx
```jsx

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
```
App.css
```css

body {
  font-family: Arial;
  background: #eee;
  text-align: center;
}

.container {
  padding: 30px;
}

.carousel {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

img {
  width: 500px;
  height: 300px;
  object-fit: cover;
  border-radius: 10px;
}

button {
  padding: 12px;
  font-size: 20px;
  cursor: pointer;
  background: black;
  color: white;
  border: none;
  border-radius: 5px;
}

p {
  font-size: 18px;
}
```
main.jsx
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./App.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## OUTPUT
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

## RESULT
The program for creating Image Carousel using React is executed successfully.