import {useState, useEffect, useRef} from "react";

export function useTimerLogic(
  settings,
  timerSettings, 
  updateTimerSettings
) {
  const intervalRef = useRef(null);
  useEffect(() => {
    if (timerSettings.isRunning && timerSettings.timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        updateTimerSettings("timeLeft", ((timerSettings.timeLeft) => timerSettings.timeLeft-1));
      }, 1000);
    }
    else if (timerSettings.timeLeft===0) {
      updateTimerSettings("isRunning", false);
      if (timerSettings.currentMode==="focus") {
        updateTimerSettings("cycleCount", timerSettings.cycleCount+1);
        if (timerSettings.cycleCount===settings.until) {
          updateTimerSettings("currentMode", "Long break");
          updateTimerSettings("timeLeft", settings.long);
        } else {
          updateTimerSettings("currentMode", "Short break");
          updateTimerSetting("timeLeft", settings.short);
        }
      } else {
        updateTimerSettings("timeLeft", settings.focus);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);
  const toggleTimer = () => {
    updateTimerSettings("isRunning", !timerSettings.isRunning);
  }
  const resetTimer = () => {
    updateTimerSettings("isRunning", false)
    if (timerSettings.currentMode==="focus") {
      updateTimerSettings("timeLeft", settings.focus);
    } else if (timerSettings.currentMode==="Short break") {
      updateTimerSettings("timeLeft", settings.short);
    } else {
      updatetimerSettings("timeLeft", settings.long);
    }
  }
}