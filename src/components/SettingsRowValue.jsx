export default function SettingsRowValue({name, value, onTogleValue}) {
  return (
    <div>
      <p>{name}</p>
      <input
        type="number"
        max="60"
        min="1"
        value={value}
        onChange={(e) => onTogleValue(e.target.value)}
      />
    </div>
  )
}