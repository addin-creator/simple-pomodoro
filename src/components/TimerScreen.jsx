import Chip from "./Chip"
export default function Timer({value, time, settings, onUpdateSettings}) {
  const timeLeft = 607;
  let upValue = "0";
  let upValue1 = "0";
  let downValue = "0";
  const compute = () => {
    upValue = Math.trunc(417 / 60).toString();
    upValue = (upValue.length===1) ? "0"+ upValue : upValue;
    downValue = (timeLeft % 60).toString();
    downValue = (downValue.length===1) ? "0"+downValue : downValue;
  }
  compute()
  return (
    <div className="flex flex-col justify-center items-center">
      <Chip
        value={value}
      />
      <div className="
          flex 
          flex-col
          text-number-input-value-500 
          text-[256px]
          font-robotoflex">
        <p className="leading-none">{upValue}</p>
        <p className="leading-none">{downValue}</p>
      </div>
      <div className="flex justify-between items-center w-[320px]">
        <button className="
            w-[80px] 
            h-[80px] 
            p-[24px] 
            rounded-3xl
            bg-back
            ">
          <img 
            alt="menu"
            src="./ph_dots-three-outline-fill.svg"
          />
        </button>
        <button
            className="
            w-[128px]
            h-[96px]
            py-[32px]
            px-[48px]
            rounded-4xl
            bg-[#ff7c7c]
            "
          >
          <img
            alt="play"
            src="ph_play-fill.svg"
          />
        </button>
        <button 
          className="
          w-[80px]
          h-[80px]
          p-[24px]
          bg-back
          rounded-3xl">
          <img
            alt="skip phase"
            src="./ph_fast-forward-fill.svg"
          />
        </button>


      </div>
    </div>
  )
}
