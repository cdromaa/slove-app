let settingsBtn = document.getElementById("settings-btn")
let foldersContainer = document.getElementById("folders-container")

let savedView = localStorage.getItem("view")

let alertContainer = document.getElementById("alert_container")
let overlay = document.getElementById("overlay")
let allElements = [
    document.querySelector("#folders-settings"),
    document.querySelector("#folders-container"),
    document.querySelector("#footer"),
    document.querySelector("h1")
]

let view = savedView ?? "list"

let addButton = document.getElementById("add-btn")

updateView()

settingsBtn.addEventListener("click", () => {
    view = view === "list" ? "grid" : "list"

    console.log(view)
    updateView()

    localStorage.setItem("view", `${view}`)
})

function updateView() {
    foldersContainer.classList.remove("list", "grid")
    foldersContainer.classList.add(`${view}`)

    if (view === "list") {
        settingsBtn.innerHTML = `<img src="../icons/grid.svg" alt="сітка">`
    }
    else if (view === "grid") {
        settingsBtn.innerHTML = `<img src="../icons/list.svg" alt="список">`
    }
}

// ALERT CONTAINER

let alertShown = 0

function showAlert() {
    if (alertShown === 0) {
        alertShown = 1

        alertContainer.classList.remove("scale-down-center")
        alertContainer.classList.add("scale-in-center")
        alertContainer.style.display = "flex"
        overlay.style.display = "unset"

        allElements.forEach((element) => {
            if (element) {
                element.classList.add("blured")
                element.classList.remove("unblured")
            }
        })
    }
}

function discardLink() {
    closeAlert()
}

function continueLink() {
    closeAlert()
}

function closeAlert() {
    if (alertShown === 1) {
        alertShown = 0

        alertContainer.classList.remove("scale-in-center")
        alertContainer.classList.add("scale-down-center")
        overlay.style.display = "none"

        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        setTimeout(() => {
            alertContainer.style.display = "none";
        }, 300);
    }
}

overlay.addEventListener("click", () => {
    if (alertShown == 1) {
        isOpened = 0
        overlay.style.display = "none"
        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })
    }
    if (alertShown === 1) {
        alertShown = 0

        alertContainer.classList.remove("scale-in-center")
        alertContainer.classList.add("scale-down-center")
        overlay.style.display = "none"
        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        setTimeout(() => {
            alertContainer.style.display = "none";
        }, 400);
    }
})