// let folders = []

// console.log(folders[1].name)
// console.log(folders[0].style)
// console.log(folders)

let settingsBtn = document.getElementById("settings-btn")
let foldersContainer = document.getElementById("folders-container")

let localStorageFolders = localStorage.getItem("folders")
let savedFolders = JSON.parse(localStorageFolders)
let folders = savedFolders ?? []

let folderSettingContainer = document.getElementById("folder-settings")

updateFolders()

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

function discardCreating() {
    closeAlert()
}

let foldersName = document.getElementById("folder-name")

function continueCreating() {
    folders.push({
        "id": crypto.randomUUID(),
        "name": foldersName.value,
        "style": "yellow",
        "wordIDs": []
    })

    updateFolders()
    console.log(folders)

    let foldersData = JSON.stringify(folders)
    localStorage.setItem("folders", foldersData)

    closeAlert()
}

function updateFolders() {
    if (folders.length < 1) {
        foldersContainer.innerHTML = ""
        foldersContainer.innerHTML += '<span class="span-empty" id="span-empty">Створи першу папку натиснувши на кнопку «Створити <img src="../icons/add.svg" alt="plus">»</span>'
    } else {
        foldersContainer.innerHTML = ""
        folders.forEach(element => {
            foldersContainer.innerHTML += `<div class="folder ${element.style}" data-folder-id="${element.id}">
            <span class="folder-dots" onclick="openFolderSettings(this)"><img src="../icons/dots.svg" alt="меню"></span>
            <span class="folder-name">${element.name}</span>
            <span class="folder-number-of-words">слів: ${element.wordIDs.length}</span>
        </div>`
        })
    }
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

        foldersName.value = ""

        setTimeout(() => {
            alertContainer.style.display = "none";
        }, 300);
    }
}

overlay.addEventListener("click", () => {
    if (alertShown == 1) {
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

        foldersName.value = ""

        setTimeout(() => {
            alertContainer.style.display = "none";
        }, 400);
    }
})

function deleteFolder(clickedElement) {
    let folderContainerID = clickedElement.closest(".folder").dataset.folderId
    console.log(folderContainerID)

    folders = folders.filter(folder => folder.id !== folderContainerID)

    let foldersData = JSON.stringify(folders)
    localStorage.setItem("folders", foldersData)

    updateFolders()
}

let selectedFolderId = null

function openFolderSettings(folderId) {
    selectedFolderId = folderId
    folderSettingContainer.style.display = "flex"
}

function closeFolderSettings() {
    selectedFolderId = null
    folderSettingContainer.style.display = "none"
}