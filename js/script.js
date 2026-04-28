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

const themeContainer = document.createElement('div')
themeContainer.className = "themeContainer"

const themeBtn = document.createElement('button')
themeBtn.className = "themeBtn"
themeBtn.id= 'changeThemeBtn'
themeBtn.innerHTML = `<i id="themeIcon" class="fa-solid fa-moon"></i> <span id="themeText">Dark Mode</span>`;

themeContainer.appendChild(themeBtn)

calculator.append(displayField, themeContainer)

main.appendChild(calculator)
document.body.appendChild(main)