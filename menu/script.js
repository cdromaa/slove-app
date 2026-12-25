let backButton = document.getElementById("back-btn")

let menuButtons = document.querySelectorAll(".a-menu")
let containerButtons = document.getElementById("buttons")

let containerCustomisaton = document.getElementById("customisation")
let containerAbout = document.getElementById("about")

let containerArray = [
    containerCustomisaton = document.getElementById("customisation"),
    containerAbout = document.getElementById("about"), containerSupport = document.getElementById("support")
]

console.log(containerArray)

let h_content = document.getElementById("header")

menuButtons.forEach((element, index) => {
    element.addEventListener("click", () => {
        containerButtons.style.display = "none";
        containerArray[index].style.display = "flex"
        backButton.style.display = "flex"
        window.history.pushState({ subview: true }, '', window.location.href);
        h_content.innerHTML = menuButtons[index].textContent
    })
})

function closeSubview() {
    containerArray.forEach(element => {
        element.style.display = "none";
        containerButtons.style.display = "flex";
        h_content.innerHTML = "Меню"
        backButton.style.display = "none";
    })
}

backButton.addEventListener("click", () => {
    closeSubview()
    history.back()
})

window.addEventListener("popstate", () => {
    closeSubview();
});