import React from "react";

import Thunderstorm from "../assets/Thunderstorm.gif";
import Rain from "../assets/Rain.gif";
import SnowDay from "../assets/Snow.gif";
import ClearDay from "../assets/ClearDay.gif";
import ClearNight from "../assets/ClearNight.gif";
import CloudsDay from "../assets/CloudsDay.gif";
import CloudsNight from "../assets/CloudsNight.gif";
import Haze from "../assets/Haze.gif";
import video from "../assets/video1.mp4";

const WeatherBackground = ({ condition, isDay }) => {
  const gifs = {
    Thunderstorm,
    Drizzle: Rain,
    Rain,
    Snow: SnowDay,
    Clear: { day: ClearDay, night: ClearNight },
    Clouds: { day: CloudsDay, night: CloudsNight },
    Mist: Haze,
    Smoke: Haze,
    Haze,
    Fog: Haze,
    default: video,
  };

  let background;

  if (condition === "Clear") {
    background = isDay ? gifs.Clear.day : gifs.Clear.night;
  } else if (condition === "Clouds") {
    background = isDay ? gifs.Clouds.day : gifs.Clouds.night;
  } else if (gifs[condition]) {
    background = gifs[condition];
  } else {
    background = gifs.default;
  }

  return (
    <div className="absolute inset-0 w-full h-full -z-10">
      {background.endsWith(".mp4") ? (
        <video
          className="w-full h-full object-cover"
          src={background}
          autoPlay
          loop
          muted
        />
      ) : (
        <img
          className="w-full h-full object-cover"
          src={background}
          alt={condition}
        />
      )}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
};

export default WeatherBackground;
