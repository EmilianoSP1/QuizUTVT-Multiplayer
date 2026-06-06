export const calculateScore = (answers) => {
  const correct = answers.filter((a) => a.isCorrect).length;
  const total = answers.length;
  const percentage = (correct / total) * 100;

  return {
    correct,
    total,
    percentage,
    passed: percentage >= 80
  };
};