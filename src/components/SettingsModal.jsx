import SettingsRowTogle from "./SettingsRowTogle"
import SettingsRowValue from "./SettingsRowValue"
export default function Settings({
  settings,
  issettingsopen,
  onUpdateSetting
}) {
  return (
    <div className={issettingsopen ? "settings" : "settings collapsed"}>
      <div>
        <h1>Settings</h1>
        <button>
          <img src="./ph_x.png"></img>
        </button>
      </div>
      <div>
        <SettingsRowTogle
          name="Dark mode" 
          value={settings.mode}
          onTogle={(val) => onUpdateSetting("mode", val)}
        />
        <SettingsRowValue
          name="Focus length"
          value={settings.focus}
          onTogleValue={(val)=>onUpdateSetting("focus", val)}
        />
        <SettingsRowValue
          name="Pomodoros until long break"
          value={settings.until}
          onTogleValue={(val)=>onUpdateSetting("until", val)}
        />
        <SettingsRowValue
          name="Short break length"
          value={settings.short}
          onTogleValue={(val)=>onUpdateSetting("short", val)}
        />
        <SettingsRowValue
          name="Long break length"
          value={settings.long}
          onTogleValue={(val)=>onUpdateSetting("long", val)}
        />
        <SettingsRowTogle
          name="Auto resume timer" 
          value={settings.resume}
          onTogle={(val) => onUpdateSetting("resume", val)}
        />
        <SettingsRowTogle
          name="Sound" 
          value={settings.sound}
          onTogle={(val) => onUpdateSetting("sound", val)}
        />
        <SettingsRowTogle
          name="Notifications" 
          value={settings.notifications}
          onToogle={(val) => onUpdateSetting("notifications", val)}
        />
      </div>
    </div>
  )
}
