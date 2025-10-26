const burger = document.getElementById('burger')
const navLinks = document.getElementById('nav-links')
const closeMenu = document.getElementById('close-menu')
burger.addEventListener('click',()=>{
  navLinks.classList.toggle('active')
  burger.classList.toggle('toggle')
})
closeMenu.addEventListener('click',()=>{
  navLinks.classList.remove('active')
  burger.classList.remove('toggle')
})
document.querySelectorAll('.nav-links a').forEach(link=>{
  link.addEventListener('click',()=>{
    navLinks.classList.remove('active')
    burger.classList.remove('toggle')
  })
})
