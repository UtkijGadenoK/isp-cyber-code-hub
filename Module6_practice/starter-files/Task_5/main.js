// This program outputs a list of animals in a shelter, but it is incomplete.
// The getPetInfoLi function must return a string with an <li> HTML element representing a pet card.
// Complete the getPetInfoLi function so that the finished result is rendered in the document.
//
// Use what you have learned, as well as the helper functions already provided:
// getH2, getSpan, getStrong, getAge
//
// Example HTML card that the function should generate:
/*
<li class="list__item">
  <h2 class="list__title">
    1. Bagira
  </h2>
  <span class="list__caption">
    Weight: <strong class="">4</strong> kg
  </span>
  <span class="list__caption">
    Birth Year: <strong class="">2019</strong>
  </span>
  <span class="list__caption">
    Age: <strong class="">4</strong> years
  </span>
</li>
*/

// Function returning an <h2> HTML element
function getH2(text, className = "") {
  return `<h2 class="${className}">
    ${text}
  </h2>`
}

// Function returning a <span> HTML element
function getSpan(text, className = "") {
  return `<span class="${className}">
    ${text}
  </span>`
}

// Function returning a <strong> HTML element
function getStrong(text, className = "") {
  return `<strong class="${className}">
    ${text}
  </strong>`
}

// Function returning age
function getAge(year) {
  return 2023 - year
}

// Function returning an <li> HTML element - the pet card
function getPetInfoLi(index, name, weight, year) {
  return "Your code should be here"
}

let index = 0 // Counter

document.write('<div class="container">')
document.write('<h1 class="main-title">Animals in the Shelter</h1>')
document.write('<ul class="list">')

index++
document.write(getPetInfoLi(index, "Bagira", 4, 2019))

index++
document.write(getPetInfoLi(index, "Lord", 19, 2018))

index++
document.write(getPetInfoLi(index, "Caesar", 6, 2020))

index++
document.write(getPetInfoLi(index, "Snowball", 4, 2021))

index++
document.write(getPetInfoLi(index, "Bim", 12, 2020))

document.write('</ul>')
document.write('</div>')
