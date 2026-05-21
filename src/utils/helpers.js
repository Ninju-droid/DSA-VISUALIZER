export const createRandomArray = (size, min = 10, max = 100) =>
  Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);

export const chooseRandomTarget = (array) => {
  if (Math.random() > 0.5) {
    return array[Math.floor(Math.random() * array.length)].toString();
  }
  return (Math.floor(Math.random() * 100) + 10).toString();
};
