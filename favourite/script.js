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

let alertHideTimeout = null
let folderSettingsHideTimeout = null

let menuMode = "main"

updateFolders()

let savedView = localStorage.getItem("view")

let alertContainer = document.getElementById("alert_container")
let overlay = document.getElementById("overlay")
let allElements = [
    document.querySelector("#folders-functions"),
    document.querySelector("#folders-container"),
    document.querySelector("#footer"),
    document.querySelector("h1"),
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

        clearTimeout(alertHideTimeout)
        alertHideTimeout = null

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
            foldersContainer.innerHTML += `<div class="folder ${element.style}" data-folder-id="${element.id}" data-folder-name="${element.name}">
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

        alertHideTimeout = setTimeout(() => {
            alertContainer.style.display = "none";
            alertHideTimeout = null
        }, 300);
    }
}

let isFolderSettingsOpen = false

overlay.addEventListener("click", () => {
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

        alertHideTimeout = setTimeout(() => {
            alertContainer.style.display = "none";
            alertHideTimeout = null
        }, 400);
    }
    if (isFolderSettingsOpen === true) {
        closeFolderSettings()
    }
})

let selectedFolder = null

function openFolderSettings(clickedElement) {
    isFolderSettingsOpen = true
    selectedFolder = clickedElement
    console.log(selectedFolder)

    clearTimeout(folderSettingsHideTimeout)
    folderSettingsHideTimeout = null

    let folderContainerName = selectedFolder.closest(".folder").dataset.folderName
    // console.log(folderContainerName)
    let folderContainer = selectedFolder.closest(".folder")
    console.log(folderContainer)

    document.getElementById("folder-settings-header").innerHTML = `Дії з папкою «<b>${folderContainerName}</b>»:`

    folderSettingContainer.classList.remove("slide-bottom")
    folderSettingContainer.classList.add("slide-top")

    overlay.style.display = "unset"
    allElements.forEach((element) => {
        if (element) {
            element.classList.add("blured")
            element.classList.remove("unblured")
        }
    })

    folderSettingContainer.style.display = "flex"
}

function closeFolderSettings() {
    isFolderSettingsOpen = false
    selectedFolder = null

    folderSettingContainer.classList.remove("slide-top")
    folderSettingContainer.classList.add("slide-bottom")

    overlay.style.display = "none"
    allElements.forEach((element) => {
        if (element) {
            element.classList.remove("blured")
            element.classList.add("unblured")
        }
    })

    folderSettingsHideTimeout = setTimeout(() => {
        folderSettingContainer.style.display = "none"
        folderSettingsHideTimeout = null
    }, 350);

}

function deleteFolder() {
    let folderContainerID = selectedFolder.closest(".folder").dataset.folderId

    folders = folders.filter(folder => folder.id !== folderContainerID)

    let foldersData = JSON.stringify(folders)
    localStorage.setItem("folders", foldersData)

    menuMode = "main"
    folderSettingsHideTimeout = setTimeout(() => {
        updateMenu()
        folderSettingsHideTimeout = null
    }, 350);

    closeFolderSettings()
    updateFolders()
}

function updateMenu(){
    let main = document.getElementById("main")
    let rename = document.getElementById("rename")
    let confirmDeletion = document.getElementById("confirmDeletion")
    let colorChange = document.getElementById("color")

    if (menuMode === "main") {
        main.style.display = "flex"
        rename.style.display = "none"
        confirmDeletion.style.display = "none"
        colorChange.style.display = "none"
    }
    else if (menuMode === "rename") {
        main.style.display = "none"
        rename.style.display = "flex"
    }
    else if (menuMode === "confirmDeletion") {
        main.style.display = "none"
        confirmDeletion.style.display = "flex"
    }
    else if (menuMode === "color") {
        main.style.display = "none"
        colorChange.style.display = "flex"
    }
}

function renameFolder() {
    menuMode = "rename"
    updateMenu()
}

function cancelColor() {
    menuMode = "main"
    updateMenu()
}

function confirmDeletion() {
    menuMode = "confirmDeletion"
    updateMenu()
}

function cancelDeletion() {
    menuMode = "main"
    updateMenu()
}

function colorChanging() {
    menuMode = "color"
    updateMenu()
}