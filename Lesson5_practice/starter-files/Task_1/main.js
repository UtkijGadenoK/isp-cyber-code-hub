// Fix the code so there are no errors in the console and the browser document displays the correct result:
// A numbered list of products with their individual weights and the total weight of all products.

document.write("<h1>Product List</h1>")
document.write("<ul>")

let index = 0
let totalWeight = 0

// Product 1
{
  index++
  let weight = prompt(`Enter weight of product ${index}`)
  let totalWeight = totalWeight + weight

  document.write(`<li>
    Product ${index}, weight: <strong>weight</strong> kg
  </li>`)
}

// Product 2
{
  index++
  let weight = prompt(`Enter weight of product ${index}`)
  let totalWeight = totalWeight + weight

  document.write(`<li>
    Product ${index}, weight: <strong>weight</strong> kg
  </li>`)
}

// Product 3
{
  index++
  let weight = prompt(`Enter weight of product ${index}`)
  let totalWeight = totalWeight + weight

  document.write(`<li>
    Product ${index}, weight: <strong>weight</strong> kg
  </li>`)
}

document.write("</ul>")
document.write('<hr>')
document.write('<p>Total weight of products: ${totalWeight} kg</p>')
