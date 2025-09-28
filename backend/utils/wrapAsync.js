export const wrapAsync = (fn) => {
  return (...args) => fn(...args).catch(err => console.error(err));
};
