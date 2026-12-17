
import { useSettings } from "../hooks/useSettings"
import { useKeyPress } from "../hooks/useKeyPress"
import { useTimer } from "../hooks/useTimer"
import { useTimerLogic } from "../hooks/useTimerLogic"
import Settings from "./SettingsModal"
import Timer from "./TimerScreen"

function SimplePomodoro() {
  
  const {settings, updateSettings} = useSettings();
  const onKeyPressP = () => {
    updateSettings("open", !settings.open)
  };
  useKeyPress(['p'], onKeyPressP);
  const {timerSettings, updateTimerSettings} = useTimer(settings);
  const {toggleTimer, resetTimer, openMenu} = useTimerLogic(settings, timerSettings, updateTimerSettings);
  return (
    <div data-mode={timerSettings.currentMode} className="relative bg-settings">
      <Settings
        settings={settings}
        onUpdateSetting={updateSettings}
        timerSettings={timerSettings}
      />
      <Timer
        timerSettings={timerSettings}
        toggleTimer={toggleTimer}
        resetTimer={resetTimer}
        openMenu={openMenu}
      />
    </div>
  )
}
export default SimplePomodoro;