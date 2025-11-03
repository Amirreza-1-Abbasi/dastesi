import { useState, useEffect } from "react";

const Countdown = ({ hours = 0, minutes = 0, seconds = 0 }) => {
  const [timeLeft, setTimeLeft] = useState(
    hours * 3600 + minutes * 60 + seconds
  );

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const hrs = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");

  return (
    <h1>
      {hrs}:{mins}:{secs}
    </h1>
  );
};

export default Countdown;
