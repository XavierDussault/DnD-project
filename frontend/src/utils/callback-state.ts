import { useRef, useState, useEffect } from "react";

const useCallbackState = <T>(value: T) => {
  const [state, setState] = useState<T>(value);
  const callback = useRef<((value: T) => void) | null>(null);

  const updateState = (newVal: T, cb?: (value: T) => void) => {
    setState(newVal);
    callback.current = cb ?? null;
  };

  useEffect(() => {
    if (callback.current) {
      callback.current(state);
      callback.current = null;
    }
  }, [state]);

  return [state, updateState] as const;
};

export default useCallbackState;
