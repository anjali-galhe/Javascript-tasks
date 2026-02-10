function calculateAge() {
  let userInput = document.getElementById("date").value;
  let result = document.getElementById("result");

  if (!userInput) {
    result.innerHTML = "!!!!!!!!!!__Please Enter your birth date__!!!!!!!!";
    return;
  }

  let birthDate = new Date(userInput);
  let today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  let monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  result.innerHTML = `You are ${age} years old.`;
}
