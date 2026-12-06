export default function Chip({value}) {
  return (
  <div className="
    flex
    bg-settings 
    border-[2px] 
    border-number-input-value-500
    justify-center
    items-center
    w-[136px]
    h-[48px]
    rounded-full
    "

  >
    <img 
    alt="brain icon" 
    src="./ph_brain-fill.svg"
    className="w-[32px] h-[32px]"
    />
    <p 
      className="
      font-robotoflex
      text-number-input-value-500 
      font-medium 
      text-2xl
      "
      >
        {value}
    </p>
  </div>
  )
}