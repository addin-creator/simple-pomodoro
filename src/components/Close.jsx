export default function CloseButton ({onClose}) {
  return (
      <button 
        aria-label="Close settings" 
        type="button" 
        className="w-[34px] h-[34px] p-[8px] cursor-pointer"
        onClick={onClose}
      >
        <img alt="Close icon" src="./ph_x.svg" className="w-[18px] h-[18px]"/>
      </button>
  ) 
}