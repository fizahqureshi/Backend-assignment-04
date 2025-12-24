const readline = require("readline");
const math = require("./math");
const greeting = require("./greeting");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Note: Every subject is of 100 marks");

rl.question("Enter your name: ", (name) => {
  console.log(greeting(name));

  rl.question("Enter your class: ", (className) => {

    rl.question("Enter Math marks: ", (mathMarks) => {
      rl.question("Enter English marks: ", (englishMarks) => {
        rl.question("Enter Science marks: ", (scienceMarks) => {

          const marks = {
            Math: mathMarks,
            English: englishMarks,
            Science: scienceMarks
          };

          const { total, count } = math.calculateTotal(marks);
          const percentage = math.calculatePercentage(total, count);
          const grade = math.calculateGrade(percentage);

          console.log("\n RESULT");
          console.log("Name:", name);
          console.log("Class:", className);
          console.log("Total Marks:", total);
          console.log("Percentage:", percentage.toFixed(2) + "%");
          console.log("Grade:", grade);

          rl.close();
        });
      });
    });

  });
});
