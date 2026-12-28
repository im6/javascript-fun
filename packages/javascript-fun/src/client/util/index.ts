export const debounce = (
  func: () => void,
  wait: number,
  immediate: boolean
) => {
  let timeout: NodeJS.Timeout;
  return function fn(this: unknown, ...args: []) {
    const later = () => {
      if (!immediate) func.apply(this, args);
    };
    const callNow = immediate && Boolean(!timeout);
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    callNow && func.apply(this, args);
  };
};

export const getNow = () => {
  const now = new Date();
  return now.toDateString();
};
