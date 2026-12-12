// This is a program that outputs a student list.
// Carefully study the code and add the ability to enter each student's name and birth year using the keyboard and prompt().

let currentYear = 2023 // Current year

// Function that outputs text to the document
function printText(text) {
  document.write(text)
}

// Function that outputs a strong tag with text to the document
function printStrong(text) {
  document.write(`<strong>${text}</strong>`)
}

// Function that calculates age and outputs it wherever it is called
function printAge(year) {
  document.write(`<strong>${currentYear - year} years</strong>`)
}

// Function that outputs one student using the available helper functions
function printStudent(index, name, year) {
  printText("<p>")
  printText(`${index}) `)
  printStrong(name)
  printText(`, birth year: `)
  printStrong(year)
  printText(", age: ")
  printAge(year)
  printText("</p>")
}

document.write("<h1>Student List</h1>")

let index = 0

// Student 1
{
  index++
  let studentName = "Masha"
  let studentYear = 2010
  printStudent(index, studentName, studentYear)
}

// Student 2
{
  index++
  let studentName = "Rita"
  let studentYear = 2009
  printStudent(index, studentName, studentYear)
}

// Student 3
{
  index++
  let studentName = "Vasya"
  let studentYear = 2007
  printStudent(index, studentName, studentYear)
}
