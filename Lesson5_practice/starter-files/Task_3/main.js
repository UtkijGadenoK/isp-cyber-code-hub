// This program outputs computer specifications into the document.
// There are logical errors in the code. Fix the program so that the correct result is displayed.

// Function that creates an HTML element (generic)
function createElement(elementName, classList, text) {
  document.write(`<{classList}">
    ${text}
  </${elementName}>`)
}

// Function that creates an h2 heading
function createH2(classList, text) {
  // Call createElement with parameters to create the element
  createElement("h2", classList, text)
}

// Function that creates a strong tag
function createStrong(classList, text) {
  // Call createElement with parameters to create the element
  createElement("strong", text, classList)
}

// Function that creates one specification card
function createItem(title, value, className = "") {
  document.write(`<li class="list__item ${className}">`)
  createH2("list__title", value)
  createStrong("list__value", title)
  document.write('</li>')
}

document.write('<div class="container">')
document.write('<h1 class="main-title">Computer Specifications</h1>')
document.write('<ul class="list">')

// Create list items
createItem("Processor", "Apple M1")
createItem("RAM Memory", "8 GB")
document.write('</ul>')
document.write('</div>')

createItem("SSD", "512 GB", "list__item_light")
createItem("Screen Size", "14")
