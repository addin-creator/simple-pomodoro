import {useState} from "react"
import { useSettings } from "../hooks/useSettings"

import Settings from "./SettingsModal"
function SimplePomodoro() {

  const {settings, updateSettings} = useSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  return (
    <div className="relative">
    <Settings
      settings={settings}
      isSettingsOpen={isSettingsOpen}
      onUpdateSetting={updateSettings}
      setIsSettingsOpen={setIsSettingsOpen}
    />
    </div>
  )
}
export default SimplePomodoro;