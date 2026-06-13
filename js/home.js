// toggle class active
const navbarNav=document.querySelector('.navbar-nav');
// ketika menu di click
document.querySelector('#hamburger-menu').
onclick=()=>{
    navbarNav.classList.toggle('active')
}

// click di luar sidebar utk menggilangkan naav
const hamburger=document.querySelector('#hamburger-menu');
document.addEventListener('click',function(e){
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)){
        navbarNav.classList.remove('active')
    }
})