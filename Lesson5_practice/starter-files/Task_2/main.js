// Make the pelmeni cooking recipe program shorter:
// 1. Use a shorter output method by combining multiple document.write() calls into one.
// 2. Identify the repeating code fragment and create a separate function with parameters (arguments) for it.
// 3. Call the function with parameters in the required parts of the program.

document.write('<div class="container">')
document.write('<h1 class="main-title">Cooking Pelmeni</h1>')

let index = 0 // Step counter

document.write('<ul class="list">')

// Step 1
index++
let text1 = "Pour water into a pot"
let className1 = ""
document.write(`<li class="list__item ${className1}">`)
document.write(`<span class="list__index">${index}</span>`)
document.write(`<p class="list__text">${text1}</p> `)
document.write(`</li>`)

// Step 2
index++
let text2 = "Take the pelmeni out of the freezer"
let className2 = ""
document.write(`<li class="list__item ${className2}">`)
document.write(`<span class="list__index">${index}</span>`)
document.write(`<p class="list__text">${text2}</p> `)
document.write(`</li>`)

// Step 3
index++
let text3 = "Drop pelmeni into hot water. CAUTION: DO NOT BURN YOURSELF!"
let className3 = "list__item_warning"
document.write(`<li class="list__item ${className3}">`)
document.write(`<span class="list__index">${index}</span>`)
document.write(`<p class="list__text">${text3}</p> `)
document.write(`</li>`)

// Step 4
index++
let text4 = "Add salt and pepper to taste"
let className4 = ""
document.write(`<li class="list__item ${className4}">`)
document.write(`<span class="list__index">${index}</span>`)
document.write(`<p class="list__text">${text4}</p> `)
document.write(`</li>`)

// Step 5
index++
let text5 = "Wait until cooked"
let className5 = ""
document.write(`<li class="list__item ${className5}">`)
document.write(`<span class="list__index">${index}</span>`)
document.write(`<p class="list__text">${text5}</p> `)
document.write(`</li>`)

// Step 6
index++
let text6 = "Bon Appétit!"
let className6 = "list__item_finish"
document.write(`<li class="list__item ${className6}">`)
document.write(`<span class="list__index">${index}</span>`)
document.write(`<p class="list__text">${text6}</p> `)
document.write(`</li>`)

document.write('</ul>')
document.write('</div>')
