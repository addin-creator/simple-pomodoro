import {
  useState,
  useCallback, 
  useEffect, 
  useRef, 
  useLayoutEffect
} from "react";
import { useSettings } from "../hooks/useSettings"
import Settings from "./SettingsModal"


function SimplePomodoro() {

  const {settings, updateSettings} = useSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const useKeyPress = (keys, callback, node=null) => {
    const callbackRef = useRef(callback);
    useLayoutEffect(() => {
      callbackRef.current = callback;
    });
    const handleKeyPress = useCallback(
      (event) => {
        if (keys.some((key)=>event.key === key)) {
          callbackRef.current(event);
        }
      },
      [keys]
    );
    useEffect(() => {
      const targetNode = node ?? document;
      targetNode && 
        targetNode.addEventListener("keydown", handleKeyPress);
    })
    return () =>
      targetNode &&
        targetNode.removeEventListener("keydown", handleKeyPress);
    }, [handleKeyPress, node]);
  };


  return (
    <div className="relative">
      <Settings
        settings={settings}
        isSettingsOpen={isSettingsOpen}
        onUpdateSetting={updateSettings}
        setIsSettingsOpen={setIsSettingsOpen}
      />
    </div>
  )
}
export default SimplePomodoro;