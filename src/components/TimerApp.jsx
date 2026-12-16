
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

  return (
    <div className="relative bg-settings">
      <Settings
        settings={settings}
        onUpdateSetting={updateSettings}
      />
      <Timer
        timerSettings={timerSettings}
        TimerLogic={() => (useTimerLogic(settings, timerSettings, updateTimerSettings))}
      />
    </div>
  )
}
export default SimplePomodoro;