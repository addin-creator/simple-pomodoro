import { useEffect, useRef} from "react";

export function useTimerLogic(
  settings,
  timerSettings, 
  updateTimerSettings
) {
  const intervalRef = useRef(null);
  useEffect(() => {
    if (timerSettings.isRunning && timerSettings.timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        updateTimerSettings("timeLeft", (prev) => prev-1);
      }, 1000);
    }
    else if (timerSettings.timeLeft===0  && timerSettings.isRunning) {
      updateTimerSettings("isRunning", false);
      if (timerSettings.currentMode==="Focus") {
        updateTimerSettings("cycleCount", timerSettings.cycleCount+1);
        if (timerSettings.cycleCount===settings.until) {
          updateTimerSettings("currentMode", "Long Break");
          updateTimerSettings("timeLeft", settings.long*60);
        } else {
          updateTimerSettings("currentMode", "Short Break");
          updateTimerSettings("timeLeft", settings.short*60);
        }
      } else if (timerSettings.currentMode==="Long Break") {
        updateTimerSettings("cycleCount", 0);
        updateTimerSettings("currentMode", "Focus");
        updateTimerSettings("timeLeft", settings.focus*60);
      } else {
        updateTimerSettings("currentMode", "Focus");
        updateTimerSettings("timeLeft", settings.focus*60);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timerSettings.isRunning, timerSettings.timeLeft, settings]);
  const toggleTimer = () => {
    updateTimerSettings("isRunning", !timerSettings.isRunning);
  }
  const resetTimer = () => {
    updateTimerSettings("isRunning", false)
    if (timerSettings.currentMode==="Focus") {
      updateTimerSettings("timeLeft", settings.focus*60);
    } else if (timerSettings.currentMode==="Short Break") {
      updateTimerSettings("timeLeft", settings.short*60);
    } else {
      updateTimerSettings("timeLeft", settings.long*60);
    }
  }
  const openMenu = () => {
    updateTimerSettings("isMenuOpen", !timerSettings.isMenuOpen)
  }
  return {toggleTimer, resetTimer, openMenu}
}