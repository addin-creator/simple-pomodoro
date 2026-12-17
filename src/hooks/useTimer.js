import {useState, useEffect} from "react";


function saveToStorage(obj) {
  try {
    localStorage.setItem("pomodoro-timer-values", JSON.stringify(obj));

  } catch(error) {
    console.warn(error);
  }
}

export function useTimer(settings) {
  const defaultTimerSettings = { 
    currentMode: "Focus",
    isRunning: false,
    timeLeft: settings.focus*60,
    cycleCount: 0,
    isMenuOpen: false,
  };
  const [timerSettings, setTimerSettings] = useState(()=>
  {
    try {
      const savedData = localStorage.getItem("pomodoro-timer-values");
      if (!savedData) {
        return defaultTimerSettings;
      }
      const parsedData = JSON.parse(savedData);
      return {...defaultTimerSettings, ...parsedData};
    } catch (error) {
      console.warn(error);
      return defaultTimerSettings
    }
  })
  function updateTimerSettings(key, value) {
    if (typeof value === "function") {
      setTimerSettings(prev=>({
        ...prev,
        [key]: value(timerSettings[key])
      }))
    } else {
      setTimerSettings(prev=>({
        ...prev,
        [key]: value
      }))
    }
  }
  useEffect(() => {
    saveToStorage(timerSettings);
  }, [timerSettings]);
  return {timerSettings, updateTimerSettings}

}