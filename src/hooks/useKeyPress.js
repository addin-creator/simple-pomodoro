import {useRef, useCallback, useEffect, useLayoutEffect} from "react"

export const useKeyPress = (keys, callback, node=null) => {
  const callbackRef = useRef(callback);
  useLayoutEffect(() => {
    callbackRef.current = callback;
  });
  const handleKeyPress = useCallback(
    (event) => {
      if (keys.some((key)=>event.key === key) && event.ctrlKey) {
        event.preventDefault();
        callbackRef.current(event);
      }
    },
    [keys]
  );
  useEffect(() => {
    const targetNode = node ?? document;
    targetNode.addEventListener("keydown", handleKeyPress);
    
    return () => {
      targetNode.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress, node]); 
}
