// Mismo Fisher-Yates que la web, reutilizado para barajar preguntas y opciones.
export const shuffle = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const shuffleQuestions = shuffle;
export const shuffleOptions = shuffle;
