const main = document.createElement("main")
const calculator = document.createElement("div")
calculator.className = "calculator"

const displayField = document.createElement('div')
displayField.className = "displayField"

const calculations = document.createElement('p')
calculations.id = "calculations"

const displayBox = document.createElement("div")
displayBox.className = "displayBox"
displayBox.id = "inputContainer"

displayField.append(calculations, displayBox)

main.appendChild(calculator)
document.body.appendChild(main)