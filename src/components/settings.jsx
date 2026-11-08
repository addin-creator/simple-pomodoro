function SettingsRowToogle({ name, value, onToogle }) {
  return (
    <div className="flex items-center justify-between">
      <p>{name}</p>
      <input 
        type="checkbox" 
        onChange={() => onToogle()}
        checked={value}
      />
    </div>
  )
}
function SettingsRowValue({name, value, onToogleValue}) {
  return (
    <div>
      <p>{name}</p>
      <input
        type="number"
        max="60"
        min="1"
        value={value}
        onChange={() => onToogleValue()}
      />
    </div>
  )
}
export function Settings({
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
        <SettingsRowToogle
          name="Dark mode" 
          value={settings.mode}
          onToogle={(val) => onUpdateSetting("mode", val)}
        />
        <SettingsRowValue
          name="Focus length"
          value={settings.focus}
          onToogleValue={(val)=>onUpdateSetting("focus", val)}
        />
        <SettingsRowValue
          name="Pomodoros until long break"
          value={settings.until}
          onToogleValue={(val)=>onUpdateSetting("until", val)}
        />
        <SettingsRowValue
          name="Short break length"
          value={settings.short}
          onToogleValue={(val)=>onUpdateSetting("short", val)}
        />
        <SettingsRowValue
          name="Long break length"
          value={settings.long}
          onToogleValue={(val)=>onUpdateSetting("long", val)}
        />
        <SettingsRowToogle
          name="Auto resume timer" 
          value={settings.resume}
          onToogle={(val) => onUpdateSetting("resume", val)}
        />
        <SettingsRowToogle
          name="Sound" 
          value={settings.sound}
          onToogle={(val) => onUpdateSetting("sound", val)}
        />
        <SettingsRowToogle
          name="Notifications" 
          value={settings.notifications}
          onToogle={(val) => onUpdateSetting("notifications", val)}
        />
      </div>
    </div>
  )
}
