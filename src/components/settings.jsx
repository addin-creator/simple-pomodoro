function settingsRowToogle({ name, value, onToogle }) {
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
function settingsRowValue({name, value, onTooglePlus, onToogleMinus}) {
  return (
    <div>
      <p>{name}</p>
      <input
        type="number"
        max="60"
        min="1"
        value={value}
      />
    </div>
  )
}
function Settings({
  settings,
  
})