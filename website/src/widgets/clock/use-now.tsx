import { DateTime } from "@rizzzse/datetime";
import { useEffect, useReducer } from "preact/hooks";

interface UseNowProps {
  interval?: number;
  utc?: boolean;
}

const offset = new Date().getTimezoneOffset();

export const useNow = ({
  interval = 1000,
  utc,
}: UseNowProps = {}): DateTime => {
  const [now, updateNow] = useReducer(DateTime.now, undefined, DateTime.now);

  useEffect(() => {
    const id = setInterval(updateNow, interval);
    return () => {
      clearInterval(id);
    };
  }, []);

  return utc ? now : now.plus({ minutes: -offset });
};
