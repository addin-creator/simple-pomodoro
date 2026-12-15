import {useState, useEffect} from "react"
const defaultSettings = {
    open: true,
    mode: false,
    focus: 25,
    until: 4,
    short: 5,
    long: 15,
    resume: false,
    sound: true,
    notifications: true
  
};
function saveToStorage(obj) {
  try {
    localStorage.setItem("pomodoro-settings", JSON.stringify(obj));
  } catch(error) {
    console.warn(error);
  }
}

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const savedData = localStorage.getItem("pomodoro-settings");
      if (!savedData) {
        return defaultSettings;
      }
      const parsedData = JSON.parse(savedData);
      return {...defaultSettings, ...parsedData};
    } catch (error) {
      console.warn(error);
      return defaultSettings
    }
  })
  function updateSettings(key, value) {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }
  useEffect(() => {
    saveToStorage(settings);
  }, [settings]);
  return {settings, updateSettings};
}
