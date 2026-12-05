let settingsBtn = document.getElementById("settings-btn")
let foldersContainer = document.getElementById("folders-container")

let view = 0

settingsBtn.addEventListener("click", () => {
    if (view === 0) {
        view = 1
        foldersContainer.classList.remove("list")
        foldersContainer.classList.add("grid")
        settingsBtn.innerHTML = 'Список <img src="../icons/list.svg" alt="Список">'
    }
    else if (view === 1) {
        view = 0
        foldersContainer.classList.remove("grid")
        foldersContainer.classList.add("list")
        settingsBtn.innerHTML = 'Сітка <img src="../icons/grid_view.svg" alt="Сітка">'
    }
})