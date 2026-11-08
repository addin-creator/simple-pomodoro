import {useState} from "react"
import { useSettings } from "../hooks/useSettings"

import Settings from "./SettingsModal"
function SimplePomodoro() {

  const {settings, updateSettings} = useSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  return (
    <>
    <Settings
      settings={settings}
      issettingsopen={isSettingsOpen}
      onUpdateSetting={updateSettings}
    />
    </>
  )
}
export default SimplePomodoro;