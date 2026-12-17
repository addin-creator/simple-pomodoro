export default function Switch({value, onTogle, color}) {

  return (
    <>
      <label className='flex cursor-pointer select-none items-center'>
        <div className='relative'>
          <input
            type='checkbox'
            checked={value}
            onChange={(e)=>onTogle(e.target.checked)}
            className='sr-only'
          />
          <div
            data-mode={color}
            className={`block h-[20px] w-[34px] rounded-full transition-colors ${
              value ? 'bg-surfaceToggle-500' : 'bg-surfaceUsual'
            }`}
          ></div>
          <div
            data-mode={color}
            className={`absolute left-[2px]  top-[2px]  flex h-[16px] w-[16px] items-center justify-center rounded-full bg-settings transition-transform shadow ${
              value ? 'translate-x-[15px]' : 'translate-x-0'
            }`}
          ></div>
        </div>
      </label>
    </>
  )
}
