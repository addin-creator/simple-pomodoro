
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
    <div className="relative">
      <Settings
        settings={settings}
        onUpdateSetting={updateSettings}
      />
      <Timer/>
    </div>
  )
}
export default SimplePomodoro;