import Stepper from './Stepper'
export default function SettingsRowValue({ name, value, onTogleValue }) {
  return (
    <div className="flex w-full h-[64px] px-[24px] items-center justify-between ">
      <p className="font-robotoflex font-regular text-base text-number-input-value-500">{name}</p>
      <Stepper 
        value={value}
        onTogle={onTogleValue}
      />
    </div>
  );
}