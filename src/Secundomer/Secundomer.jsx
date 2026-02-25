import React, { useState, useEffect } from "react";

function Timer() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [milliseconds, setMilliseconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setMilliseconds((ms) => {
          if (ms < 99) return ms + 1;

          setSeconds((s) => {
            if (s < 59) return s + 1;

            setMinutes((m) => {
              if (m < 59) return m + 1;

              setHours((h) => (h < 23 ? h + 1 : 0));
              return 0;
            });
            return 0;
          });
          return 0;
        });
      }, 100);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  const resetTimer = () => {
    setIsActive(false);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    setMilliseconds(0);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h1 className="text-2xl font-medium text-gray-900">
        Vaqt: {hours}:{minutes}:{seconds}:{milliseconds}
      </h1>

      <div className="flex gap-2">
        <button
          onClick={() => setIsActive(!isActive)}
          className={`px-4 py-2 rounded text-white ${
            isActive ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {isActive ? "Stop" : "Start"}
        </button>

        <button
          onClick={resetTimer}
          className="px-4 py-2 text-white bg-gray-500 rounded"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Timer;
