import styles from "./clock.module.css";
import { JA_WEEK_DAY_NAMES } from "./constants";
import { useNow } from "./use-now";
import { padZero } from "./utils";

export const Clock: preact.FunctionComponent = () => {
  const now = useNow();

  return (
    <div class={styles.datetime}>
      <div class={styles.date}>
        {now.year} / {padZero(now.month, 2)} / {padZero(now.day, 2)} (
        {JA_WEEK_DAY_NAMES[now.weekday]})
      </div>
      <div class={styles.time}>
        {padZero(now.hour, 2)}:{padZero(now.minute, 2)}:{padZero(now.second, 2)}
      </div>
    </div>
  );
};
