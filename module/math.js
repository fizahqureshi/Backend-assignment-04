function calculateTotal(marks) {
  let total = 0;
  let count = 0;

  for (let subject in marks) {
    total += Number(marks[subject]);
    count++;
  }

  return { total, count };
}

function calculatePercentage(total, count) {
  return total / count;
}

function calculateGrade(percentage) {
  return percentage >= 90 ? "A+"
       : percentage >= 80 ? "A"
       : percentage >= 70 ? "B"
       : percentage >= 60 ? "C"
       : "Fail";
}

module.exports = {
  calculateTotal,
  calculatePercentage,
  calculateGrade
};
