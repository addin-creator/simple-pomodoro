import Chip from "./Chip"
export default function Timer({timerSettings, updateTimerSettings}) {
  
  const compute = (timeLeft, value) => {
    if (value==="up") {
      const res = Math.trunc(timeLeft/60).toString();
      return (res.length===1) ? "0"+res : res
    } else {
      const res = Math.trunc(timeLeft%60).toString();
      return (res.length===1) ? "0"+res : res
    }
  }

  return (
    <div className="flex flex-col justify-center items-center">
      <Chip
        value={timerSettings.currentMode}
      />
      <div className="
          flex 
          flex-col
          text-number-input-value-500 
          text-[256px]
          font-robotoflex">
        <p className="leading-none">{compute(timerSettings.timeLeft, "up")}</p>
        <p className="leading-none">{compute(timerSettings.timeLeft, "down")}</p>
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
