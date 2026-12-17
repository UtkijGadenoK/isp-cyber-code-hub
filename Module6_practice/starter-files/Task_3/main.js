// This program outputs a list of students to the document.
// Add sequential numbering to each student in the list using an index variable and increment (++).

// Function that returns age based on birth year
function getAge(year) {
  return 2023 - year
}

// Function that returns an <li> HTML element with student data.
// Two parameters are passed to the function: student name and birth year.
function getUserLi(name, year) {
  return `<li>
    ${name},
    birth year: ${year},
    age: ${getAge(year)}
  </li>`
}

// Function that outputs text and HTML elements to the screen.
// Convenient to use as a shortcut for document.write()
function dw(text) {
  document.write(text)
}

dw("<h1>Student List</h1>")
dw("<ul>")
dw(getUserLi("Tony Stark", 1970))
dw(getUserLi("Steve Rogers", 1918))
dw(getUserLi("Thor Odinson", 965))
dw(getUserLi("Natasha Romanoff", 1984))
dw(getUserLi("Bruce Banner", 1969))
dw("</ul>")
