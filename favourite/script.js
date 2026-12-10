let settingsBtn = document.getElementById("settings-btn")
let foldersContainer = document.getElementById("folders-container")

let savedView = localStorage.getItem("view")

let view = savedView ?? "list"

updateView()

settingsBtn.addEventListener("click", () => {
    view = view === "list" ? "grid" : "list"

    console.log(view)
    updateView()
})

function updateView() {
    foldersContainer.classList.remove("list", "grid")
    foldersContainer.classList.add(`${view}`)

    if(view === "list") {
        settingsBtn.innerHTML = `Сітка <img src="../icons/grid.svg" alt="сітка">`
    }
    else if (view === "grid") {
        settingsBtn.innerHTML = `Список <img src="../icons/list.svg" alt="список">`
    }

    localStorage.setItem("view", `${view}`)
}