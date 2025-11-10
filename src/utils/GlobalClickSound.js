// GlobalClickSound.js
import { useEffect } from "react";
import click from "/sounds/click.mp3";

const GlobalClickSound = () => {
  useEffect(() => {
    const audio = new Audio(click);
    audio.volume = 0.5;

    const handleClick = (e) => {
      const tag = e.target.tagName.toLowerCase();
      if (
        [
          "input",
          "textarea",
          "select",
          "div",
          "Stack",
          "Box",
          "Typography",
          "p",
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
        ].includes(tag)
      )
        return;
      audio.currentTime = 0;
      audio.play();
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null; // this component doesn't render anything
};

export default GlobalClickSound;
