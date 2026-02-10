function calculateGrade() {
  const s1 = parseFloat(document.getElementById("sub1").value);
  const s2 = parseFloat(document.getElementById("sub2").value);
  const s3 = parseFloat(document.getElementById("sub3").value);
  const s4 = parseFloat(document.getElementById("sub4").value);
  const s5 = parseFloat(document.getElementById("sub5").value);

  if (isNaN(s1) || isNaN(s2) || isNaN(s3) || isNaN(s4) || isNaN(s5)) {
    document.getElementById("result").innerHTML = "Please enter all subject marks!";
    document.getElementById("result").style.color = "red";
    return;
  }

  const total = s1 + s2 + s3 + s4 + s5;
  const percentage = (total / 500) * 100;
  let grade = "";

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 50) grade = "D";
  else grade = "F (Fail)";

  document.getElementById("result").innerHTML =
    `Total: ${total} / 500 <br> Percentage: ${percentage.toFixed(2)}% <br> Grade: ${grade}`;
  document.getElementById("result").style.color = "black";
}
