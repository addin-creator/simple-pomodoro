import Switch from "./Switch"
export default function SettingsRowTogle({ name, value, onTogle, color }) {
  return (
    <div className="flex justify-between items-center w-full h-[64px] px-[24px] ">
      <p data-mode={color}className="text-number-input-value-500 font-robotoflex font-regular text-base ">{name}</p>
      <Switch
        value={value}
        onTogle={onTogle}
        color={color}
      />
    </div>
  );
}