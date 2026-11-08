import {useState} from "react"
import {useSettings} from "./useSettings"

import {Settings} from "./settings"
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