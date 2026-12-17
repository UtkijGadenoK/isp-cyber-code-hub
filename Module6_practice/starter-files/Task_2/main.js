// Fix the code so that the correct result is output to the document,
// specifically the age calculated from the birth year entered in prompt().

// Function that returns age based on birth year
function getAge(year) {
  let return = 2023 - year
}

// This function is an enhanced prompt that displays an input dialog
// and converts the entered value to a number. Returns the input result as a number.
function numberPrompt(text) {
  let year = prompt(text)
  return numberYear
  let numberYear = Number(text)
}

let year = numberPrompt("Enter birth year")
let age = getAge(year)

document.write("<h1>Age Calculation</h1>")
document.write(`<p>
  Age: <strong>${age}</strong>
</p>`)
