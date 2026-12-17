import SettingsRowTogle from "./SettingsRowTogle"
import SettingsRowValue from "./SettingsRowValue"
import CloseButton from "./Close"
export default function Settings({
  settings,
  onUpdateSetting,
  timerSettings,
}) {
  if (!settings.open) {
    return null;
  }
  return (
    <div data-mode={timerSettings.currentMode} className="w-[444px] h-[610px] bg-settings rounded-3xl flex-col shadow-md absolute top-10 left-10">
      <div className="flex justify-between px-[24px] py-[27px] ">
        <h1 data-mode={timerSettings.currentMode} className="text-number-input-value-500 font-robotoflex font-bold text-2xl">Settings</h1>
        <CloseButton
          onClose={()=>onUpdateSetting("open", false)}
        />
      </div>
      <div>
        <SettingsRowTogle
          name="Dark mode" 
          value={settings.mode}
          onTogle={(val) => onUpdateSetting("mode", val)}
          color={timerSettings.currentMode}
        />
        <SettingsRowValue
          name="Focus length"
          value={settings.focus}
          onTogleValue={(val) => onUpdateSetting("focus", val)}
          color={timerSettings.currentMode}
        />
        <SettingsRowValue
          name="Pomodoros until long break"
          value={settings.until}
          onTogleValue={(val) =>onUpdateSetting("until", val)}
          color={timerSettings.currentMode}
        />
        <SettingsRowValue
          name="Short break length"
          value={settings.short}
          onTogleValue={(val)=>onUpdateSetting("short", val)}
          color={timerSettings.currentMode}
        />
        <SettingsRowValue
          name="Long break length"
          value={settings.long}
          onTogleValue={(val)=>onUpdateSetting("long", val)}
          color={timerSettings.currentMode}
        />
        <SettingsRowTogle
          name="Auto resume timer" 
          value={settings.resume}
          onTogle={(val) => onUpdateSetting("resume", val)}
          color={timerSettings.currentMode}
        />
        <SettingsRowTogle
          name="Sound" 
          value={settings.sound}
          onTogle={(val) => onUpdateSetting("sound", val)}
          color={timerSettings.currentMode}
        />
        <SettingsRowTogle
          name="Notifications" 
          value={settings.notifications}
          onTogle={(val) => onUpdateSetting("notifications", val)}
          color={timerSettings.currentMode}
        />
      </div>
    </div>
  )
}
