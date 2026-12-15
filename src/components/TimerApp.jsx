
import { useSettings } from "../hooks/useSettings"
import { useKeyPress } from "../hooks/useKeyPress"
import Settings from "./SettingsModal"
import Timer from "./TimerScreen"

function SimplePomodoro() {

  const {settings, updateSettings} = useSettings();
  const onKeyPressP = () => {
    updateSettings("open", !settings.open)
  };
  useKeyPress(['p'], onKeyPressP);


  return (
    <div className="relative bg-settings">
      <Settings
        settings={settings}
        onUpdateSetting={updateSettings}
      />
      <Timer
        value="Focus"
      />
    </div>
  )
}
export default SimplePomodoro;