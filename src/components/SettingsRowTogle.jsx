import Switch from "./Switch"
export default function SettingsRowTogle({ name, value, onTogle }) {
  return (
    <div className="flex justify-between items-center w-full h-[64px] px-[24px] ">
      <p className="text-number-input-value-500 font-robotoflex font-regular text-base ">{name}</p>
      <Switch
        value={value}
        onTogle={onTogle}
      />
    </div>
  );
}