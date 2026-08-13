const gradeDisplay = document.querySelector('#gradeDisplay');
const messageDisplay = document.querySelector('#messageDisplay');
const marksInput = document.querySelector('#marksInput');


//====calculates grade when button is clicked====
function calculateGrade() {
  const marks = Number(marksInput.value);

  if (marks === "" || isNaN(marks)) {
    alert("Please enter a valid number");
    marksInput.focus(); 
    return;
  }
  
  if (marks < 0 || marks > 100) {
    alert("Please enter marks between 0 and 100"); 
    marksInput.focus();  
    return;
  }

  let grade = "";
  let message = "";
  let gradeClass = "";
  let emoji = "";

  if (marks >= 80){
    grade = "A";
    message = "Excellent! Outstanding performance!";
    gradeClass = "grade-a";
    emoji = "🌟";
  } else if (marks >= 70) {
    grade = "B";
    message = " Good! Well done!";
    gradeClass = "grade-b";
    emoji = "👍";
  } else if (marks >= 60) {
    grade = "C";
    message = " Average. Keep practicing!";
    gradeClass = "grade-c";
    emoji = "📚";
  } else if (marks >= 50) {
    grade = "D";
    message = "Below average. Need improvement!";
    gradeClass = "grade-d";
    emoji = "⚠️";
  } else {
    grade = "F";
    message = "Fail. Please try harder next time!";
    gradeClass = "grade-f";
    emoji = "❌";
  }

  gradeDisplay.textContent = `${emoji} ${grade}`;
  messageDisplay.textContent = message;
};

//======resets everything to default===
function clearAll() {
  marksInput.value = "";
  gradeDisplay.textContent = "";
  messageDisplay.textContent = "Enter your marks to get started";
  marksInput.focus();
};

//=========press Enter to calculate=====
marksInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter'){
    calculateGrade();
  }
});