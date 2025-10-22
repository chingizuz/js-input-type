const input = document.querySelector('.input')
const icon = document.querySelector('.icon')

icon.addEventListener('click', function(){
  if(input.type === 'text'){
    input.type = 'password'
    icon.className = "fa-solid fa-eye icon"
  } else {
    input.type = 'text'
    icon.className = "fa-solid fa-eye-slash icon"
  }
})