export default function Chip({value}) {
  return (
  <div className="
    flex
    bg-back 
    border-[2px] 
    border-number-input-value-500
    justify-center
    items-center
    rounded-full
    py-[9px]
    px-[16px]
    "
    data-mode={value}
  >
  { value==="Focus" ?
    <img 
      alt="brain icon" 
      src="./ph_brain-fill.svg"
      className="w-[32px] h-[32px]"
    />
    :
    <img
      alt="coffee icon"
      src="./ph_coffee.svg"
      className="w-[32px] h-[32px]"
    />
  }
    <p 
      data-mode={value}
      className="
      ml-[8px]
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