const btn = document.querySelector('button')
const heading = document.querySelector('h2')
let i = 0


btn.addEventListener('click', function(){
    heading.textContent = `You won ${i++} cookies!`
})