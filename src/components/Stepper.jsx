export default function Stepper({value, onTogle, color}) {
  return (
    <>
      <div className="flex font-normal bg-settings ">
        <input
          data-mode={color}
          type="number"
          max="60"
          min="1"
          step="1"
          value={value} 
          onChange={(e) => {
            const val = Math.max(1, Math.min(60, Number(e.target.value)));
            onTogle(String(val));
          }}
          className="w-[66px] h-[40px] leading-[1.65] block p-0 m-0 pl-[20px]  border border-r-0 border-[#00000026] focus:outline-none [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none font-robotoflex text-number-input-value-500 text-base rounded-l-lg text-center"
        />
        <div className="flex flex-col border-y border-l-0 border-[#00000026] rounded-r-lg overflow-hidden h-[40px]">
          <button 
            type="button"
            data-mode={color}
            className="w-[30px] h-1/2 flex items-center justify-center  cursor-pointer select-none border border-[#00000026] hover:bg-gray-50 active:bg-gray-100 transition-colors appearance-none rounded-tr-lg"
            onClick={()=>onTogle(String(Math.min(60, Number(value)+1)))}>
            <img alt="Increase value" className="w-3 h-3" src="./arrow_up.svg"/>
          </button>
          <button 
            type="button" 
            data-mode={color}
            className="w-[30px] h-1/2 flex items-center justify-center cursor-pointer select-none border border-[#00000026] hover:bg-gray-50 active:bg-gray-100 transition-colors appearance-none rounded-br-lg"
            onClick={()=>onTogle(String(Math.max(1, Number(value)-1)))}>
            <img alt="Decrease value" className="w-3 h-3" src="./arrow_down.svg"/>
          </button>
        </div>
      </div>
    </>
  )
}