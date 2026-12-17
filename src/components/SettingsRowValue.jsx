import Stepper from './Stepper'
export default function SettingsRowValue({ name, value, onTogleValue, color }) {
  return (
    <div className="flex w-full h-[64px] px-[24px] items-center justify-between ">
      <p data-mode={color} className="font-robotoflex font-regular text-base text-number-input-value-500">{name}</p>
      <Stepper 
        value={value}
        onTogle={onTogleValue}
        color={color}
      />
    </div>
  );
}