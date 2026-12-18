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

        foldersName.placeholder = 'Наприклад: "Цікаві слова"'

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

function generateId() {
    const bytes = crypto.getRandomValues(new Uint8Array(16))

    return Array.from(bytes, byte =>
        byte.toString(16).padStart(2, "0")
    ).join("")
}

function continueCreating() {
    if (foldersName.value.trim() !== "") {
        folders.push({
            "id": generateId(),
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
    else if (foldersName.value === "") {
        foldersName.placeholder = "Назва обов'язкова!"
    }
}

function updateFolders() {
    if (folders.length < 1) {
        foldersContainer.innerHTML = ""
        foldersContainer.innerHTML += '<span class="span-empty" id="span-empty">Створи першу папку натиснувши на кнопку «Створити <img src="../icons/add.svg" alt="plus">»</span>'
    } else {
        foldersContainer.innerHTML = ""
        folders.forEach(folder => {
            let divFolder = document.createElement("div");
            divFolder.classList.add("folder", `${folder.style}`)
            divFolder.dataset.folderName = folder.name
            divFolder.dataset.folderId = folder.id

            let folderDots = document.createElement("span")
            folderDots.classList.add("folder-dots")
            folderDots.addEventListener('click', () => {openFolderSettings(folderDots)})

            let folderImage = document.createElement("img")
            folderImage.src = "../icons/dots.svg"
            folderImage.alt = "меню"

            let nameSpan = document.createElement("span")
            nameSpan.classList.add("folder-name")
            nameSpan.textContent = folder.name

            let numberOfWordsSpan = document.createElement("span")
            numberOfWordsSpan.classList.add("folder-number-of-words")
            numberOfWordsSpan.textContent = `слів: ${folder.wordIDs.length}`





            divFolder.appendChild(folderDots)
            folderDots.appendChild(folderImage)
            divFolder.appendChild(nameSpan)
            divFolder.appendChild(numberOfWordsSpan)

            foldersContainer.appendChild(divFolder)


            // divFolder.innerHTML = `<span class="folder-dots"><img src="../icons/dots.svg" alt="меню"></span>
            // <span class="folder-number-of-words">слів: ${folder.wordIDs.length}</span>`
            // document.querySelectorAll(".folder-dots").addEventListener('click', () => {openFolderSettings(this)})
            // document.folderContainer.appendChild(divFolder)
        });

        // folders.forEach(element => {
        // foldersContainer.innerHTML += `<div class="folder ${element.style}" data-folder-id="${element.id}" data-folder-name="${element.name}">
        // <span class="folder-dots" onclick="openFolderSettings(this)"><img src="../icons/dots.svg" alt="меню"></span>
        // <span class="folder-name">${element.name}</span>
        // <span class="folder-number-of-words">слів: ${element.wordIDs.length}</span>
        // </div>`
        // })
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

    document.querySelectorAll(".folder-settings-header>b").forEach((header) => {
        header.textContent = folderContainerName
    })

    // document.getElementById("folder-settings-header").textContent = `Дії з папкою «<b>${folderContainerName}</b>»:`
    // document.getElementById("header-rename").textContent = `Перейменувати папку «<b>${folderContainerName}</b>»:`
    // document.getElementById("header-color").textContent = `Колір папки «<b>${folderContainerName}</b>»:`
    // document.getElementById("header-confirm-deletion").textContent = `Точно видалити папку «<b>${folderContainerName}</b>»?`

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
        folderSettingContainer.style.display = "none";
        setMenuMode("main")
        folderSettingsHideTimeout = null
    }, 300);

}

function deleteFolder() {
    let folderContainerID = selectedFolder.closest(".folder").dataset.folderId

    folders = folders.filter(folder => folder.id !== folderContainerID)

    let foldersData = JSON.stringify(folders)
    localStorage.setItem("folders", foldersData)

    setMenuMode("main")
    updateMenu()
    closeFolderSettings()
    updateFolders()
}

const menuSections = {
    main: document.getElementById("main"),
    rename: document.getElementById("rename"),
    color: document.getElementById("color"),
    confirmDeletion: document.getElementById("confirmDeletion")
}

function updateMenu() {
    Object.entries(menuSections).forEach(([mode, element]) => {
        element.style.display = mode === menuMode ? "flex" : "none"
    })
}

function setMenuMode(mode) {
    if (mode === "main") {
        document.getElementById("folder-rename-input").value = ""
    }
    else if (mode === "rename") {
        let folderContainerName = selectedFolder.closest(".folder").dataset.folderName
        document.getElementById("folder-rename-input").value = folderContainerName
    }
    else if (mode === "color") {
        updateSelectedStyle()
    }

    menuMode = mode
    updateMenu()
}

function renameFolder() {
    if (document.getElementById("folder-rename-input").value.trim() !== "") {
        let folderContainerId = selectedFolder.closest(".folder").dataset.folderId
        let newFolderName = document.getElementById("folder-rename-input").value

        let folder = folders.find(item => item.id === folderContainerId)

        console.log(folder, newFolderName)

        if (folder !== undefined) {
            folder.name = newFolderName
            let foldersData = JSON.stringify(folders)
            localStorage.setItem("folders", foldersData)
        }

        closeFolderSettings()
        updateFolders()
    }
    else if (document.getElementById("folder-rename-input").value === "") {
        document.getElementById("folder-rename-input").placeholder = 'Впиши нову назву!'
    }
}

let styleSquares = document.querySelectorAll(".style-squares>img")

// console.log(styleSquares)

function updateSelectedStyle() {
    let folderId = selectedFolder.closest(".folder").dataset.folderId
    let folder = folders.find(item => item.id === folderId)

    if (!folder) return

    styleSquares.forEach(square => {
        square.classList.toggle(
            "selected-style",
            square.dataset.styleId === folder.style
        )
    })
}

styleSquares.forEach(style => {
    let styleId = style.dataset.styleId

    style.addEventListener("click", () => {
        let folderContainerId = selectedFolder.closest(".folder").dataset.folderId

        let folder = folders.find(item => item.id === folderContainerId)

        if (folder !== undefined) {
            folder.style = styleId
            let foldersData = JSON.stringify(folders)
            localStorage.setItem("folders", foldersData)
        }
        // console.log(style)

        updateSelectedStyle()
        updateFolders()
    })
});