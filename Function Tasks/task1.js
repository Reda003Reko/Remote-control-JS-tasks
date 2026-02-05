// 6) Exam Grader
// Grade an exam:- Enter score (0–100)-
// Bonus +3 points for good attendance-
// Cap at 100-
// Determine grade (A/B/C/D/F)-
// Pass if score >= 50

// Example: Score=48 + Attendance +3 = 51 → Grade=D → Status: PASS

function yourScore() {
  let enterYourScore = +prompt("Enter Your Score ?");
  if (enterYourScore >= 90) {
    console.log("Score = " + enterYourScore);

    let bonus = confirm("Do You Have Good Attendance ?");
    if (bonus == true) {
      bonus = 3;
      console.log("Attendance = " + 3);
    }
    let finalScore = enterYourScore + bonus;
    console.log("Final Score = " + finalScore);
    console.log("Grade = " + "A");
    if (finalScore > 50) {
      console.log("Status: PASS");
    } else {
      console.log("Status: FAIL");
    }
  } else if (enterYourScore >= 80) {
    console.log("Score = " + enterYourScore);

    let bonus = confirm("Do You Have Good Attendance ?");
    if (bonus == true) {
      bonus = 3;

      console.log("Attendance = " + 3);
    }
    let finalScore = enterYourScore + bonus;
    console.log("Final Score = " + finalScore);
    console.log("Grade = " + "B");
    if (finalScore > 50) {
      console.log("Status: PASS");
    } else {
      console.log("Status: FAIL");
    }
  } else if (enterYourScore >= 70) {
    console.log("Score = " + enterYourScore);
    let bonus = confirm("Do You Have Good Attendance ?");
    if (bonus == true) {
      bonus = 3;

      console.log("Attendance = " + 3);
    }
    let finalScore = enterYourScore + bonus;
    console.log("Final Score = " + finalScore);
    console.log("Grade = " + "C");
    if (finalScore > 50) {
      console.log("Status: PASS");
    } else {
      console.log("Status: FAIL");
    }
  } else if (enterYourScore >= 60) {
    console.log("Score = " + enterYourScore);

    let bonus = confirm("Do You Have Good Attendance ?");
    if (bonus == true) {
      bonus = 3;

      console.log("Attendance = " + 3);
    }
    let finalScore = enterYourScore + bonus;
    console.log("Final Score = " + finalScore);
    console.log("Grade = " + "C");
    if (finalScore > 50) {
      console.log("Status: PASS");
    } else {
      console.log("Status: FAIL");
    }
  } else if (enterYourScore >= 50) {
    console.log("Score = " + enterYourScore);

    let bonus = confirm("Do You Have Good Attendance ?");
    if (bonus == true) {
      bonus = 3;

      console.log("Attendance = " + 3);
    }
    let finalScore = enterYourScore + bonus;
    console.log("Final Score = " + finalScore);
    console.log("Grade = " + "D");
    if (finalScore > 50) {
      console.log("Status: PASS");
    } else {
      console.log("Status: FAIL");
    }
  } else if (enterYourScore >= 40) {
    console.log("Score = " + enterYourScore);

    let bonus = confirm("Do You Have Good Attendance ?");
    if (bonus == true) {
      bonus = 3;

      console.log("Attendance = " + 3);
    }
    let finalScore = enterYourScore + bonus;
    console.log("Final Score = " + finalScore);
    console.log("Grade = " + "F");
    if (finalScore > 50) {
      console.log("Status: PASS");
    } else {
      console.log("Status: FAIL");
    }
  }
}
console.log("------------------------------");
