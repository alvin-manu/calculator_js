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
themeBtn.id = 'changeThemeBtn'
themeBtn.innerHTML = `<i id="themeIcon" class="fa-solid fa-moon"></i> <span id="themeText">Dark Mode</span>`;

themeContainer.appendChild(themeBtn)

const calculateButtons = document.createElement("div")
calculateButtons.className = "calculateButtons"

const button = [
    { text: "Ac", onclick: "clearAll()", class: "clearBtn" },
    { text: '<i class="fa-solid fa-delete-left"></i>', onclick: 'deleteLast()', class: 'clearBtn' },
    { text: "/", onclick: "addInput('/')", class: "sign" },
    { text: "*", onclick: "addInput('*')", class: "sign" },

    { text: "7", onclick: "addInput('7')", class: "" },
    { text: "8", onclick: "addInput('8')", class: "" },
    { text: "9", onclick: "addInput('9')", class: "" },
    { text: "-", onclick: "addInput('-')", class: "sign" },

    { text: "4", onclick: "addInput('4')", class: "" },
    { text: "5", onclick: "addInput('5')", class: "" },
    { text: "6", onclick: "addInput('6')", class: "" },
    { text: "+", onclick: "addInput('+')", class: "sign" },

    { text: "1", onclick: "addInput('1')", class: "" },
    { text: "2", onclick: "addInput('2')", class: "" },
    { text: "3", onclick: "addInput('3')", class: "" },
    { text: "=", onclick: "addInput('=')", class: "sign tallBth" },

    { text: "0", onclick: "addInput('0')", class: "wideBth" },
    { text: ".", onclick: "addInput('.')", class: "." }
]

button.forEach((item) => {
    const button = document.createElement('button')
    button.innerHTML = item.text
    button.className = item.class
    button.addEventListener('click', () => {
        item.onclick
    })
    calculateButtons.appendChild(button)
})

calculator.append(displayField, themeContainer, calculateButtons)

main.appendChild(calculator)
document.body.appendChild(main)