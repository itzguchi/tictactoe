const button = document.querySelector('[night]')
const body = document.body

const modes = {
  night: "Night mode",
  day: "Day mode"
}

button.addEventListener('click', () => {
  body.classList.toggle('night')
})