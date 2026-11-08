export default function SettingsRowTogle({ name, value, onTogle }) {
  return (
    <div className="flex items-center justify-between">
      <p>{name}</p>
      <input 
        type="checkbox" 
        onChange={(e) => onTogle(e.target.checked)}
        checked={value}
      />
    </div>
  );
}