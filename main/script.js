const wordContainer = document.getElementById("wordContainer");
let starSelected
let alertHideTimeout = null

let allElements = [
    document.querySelector("h1"),
    document.getElementById("wordContainer"),
    document.querySelector("footer")
]

let alertContainer = document.getElementById("alert_container")
let overlay = document.getElementById("overlay")
let alertShown = 0

let localStorageFolders = localStorage.getItem("folders")
let savedFolders = JSON.parse(localStorageFolders)
let folders = savedFolders ?? []
console.log(savedFolders)
console.log(folders)

let selectedCheckboxesId = []
let checkboxes

let folderList = document.getElementById("folder-list")
let folderEmptySpan = document.querySelector(".folder-empty")

updateFolderList()

fetch('./words.json')
    .then(res => res.json())
    .then(data => {
        const randomIndex = Math.floor(Math.random() * data.length);
        const post = data[randomIndex];

        // 1. Перше значення (показуємо завжди)
        const firstMeaning = post.meanings[0];
        let firstMeaningHTML = `
            <span class='above-word definition'>1. ${firstMeaning.definition}</span><br>
            <span class='above-word example'><em>${firstMeaning.example}</em></span><br>
        `;

        // 2. Усі НАСТУПНІ значення (якщо вони є) збираємо в додатковий блок
        let extraMeaningsHTML = '';
        if (post.meanings.length > 1) {
            post.meanings.slice(1).forEach((meaning, index) => {
                extraMeaningsHTML += `
                    <span class='above-word definition'>${index + 2}. ${meaning.definition}</span><br>
                    <span class='above-word example'><em>${meaning.example}</em></span><br><br>
                `;
            });
        }

        // 3. Синоніми
        let synonymsHTML = '';
        if (post.synonyms && post.synonyms.length > 0) {
            synonymsHTML = `<span class='above-word synonyms'><strong>Синоніми:</strong> ${post.synonyms.join(', ')}</span><br><br>`;
        }

        // 4. Посилання на Горох
        let cleanWord = post.word.replace(/[\u0301]/g, "");
        let linkToGorohHTML = `<a href='https://goroh.pp.ua/%D0%A2%D0%BB%D1%83%D0%BC%D0%B0%D1%87%D0%B5%D0%BD%D0%BD%D1%8F/${cleanWord}' class='link_goroh' target='_blank' rel="noopener noreferrer">Дослідити це слово (goroh.pp.ua)</a>`;

        // Перевіряємо, чи є взагалі що ховати під кнопку
        const hasExtraContent = post.meanings.length > 1 || (post.synonyms && post.synonyms.length > 0);

        // Вставляємо все в DOM один раз
        // Замість старого display: none, робимо таку структуру в innerHTML:
        wordContainer.innerHTML = `
                    <div class='word-card'>
                        <span class='word' data-word-id="${post.id}">${post.word}<span class="star-favourite"><img src="../icons/star.svg" id="star" onclick="starSelectedFunction(this)"></span></span><br></span>
                        <span class='above-word part_of_speech'>[${post.part_of_speech}]</span>
                        <hr>
                        
                        ${firstMeaningHTML}

                        <!-- Обгортка для анімації (grid) -->
                        <div class="extra-wrapper" id="extraWrapper">
                            <div class="extra-content">
                                ${extraMeaningsHTML}
                                ${synonymsHTML}
                                ${linkToGorohHTML}
                            </div>
                        </div>

                        ${hasExtraContent ? `
                            <button class="display-more-btn" id="displayBtn">
                                <span id="btnText">Показати більше</span>
                                <img src="../icons/arrow_downward.svg" id="btnIcon" class="btn-icon">
                            </button>
                        ` : ''}
                    </div>
                `;

        // 5. Додаємо клік на кнопку (якщо кнопка є на сторінці)
        if (hasExtraContent) {
            const displayBtn = document.getElementById('displayBtn');
            const extraWrapper = document.getElementById('extraWrapper');
            const btnText = document.getElementById('btnText');
            const btnIcon = document.getElementById('btnIcon');

            let isExpanded = false;

            displayBtn.addEventListener("click", () => {
                isExpanded = !isExpanded;
                extraWrapper.classList.toggle("is-open", isExpanded); // Перемикаємо клас для плавної анімації висоти
                btnIcon.classList.toggle("rotate", isExpanded); // Обертаємо стрілочку за допомогою CSS-класу
                btnText.textContent = isExpanded ? "Показати менше" : "Показати більше"; // Змінюємо текст кнопки
            });
        }
    });

// let wordStar = document.getElementById("star")
// console.log(wordStar)

function starSelectedFunction(starButton) {
    // if (starSelected === 0) {
    //     starSelected = 1
    //     starButton.src = "../icons/star_selected.svg"
    // }
    // else if (starSelected === 1) {
    //     starSelected = 0
    //     starButton.src = "../icons/star.svg"
    // }

    starSelected = starButton
    let bTag = document.querySelector(".alert-text>b")
    bTag.textContent = starSelected.closest(".word").textContent

    if (alertShown === 0) {
        alertShown = 1

        clearTimeout(alertHideTimeout)
        alertHideTimeout = null

        alertContainer.classList.remove("scale-down-center")
        alertContainer.classList.add("scale-in-center")
        alertContainer.style.display = "flex"
        overlay.style.display = "unset"
        document.body.style.overflow = "hidden"

        allElements.forEach((element) => {
            if (element) {
                element.classList.add("blured")
                element.classList.remove("unblured")
            }
        })
    }
    checkIfWordAlreadyInFolder()
}

overlay.addEventListener("click", () => {
    discard()
})

function discard() {
    if (alertShown === 1) {
        alertShown = 0

        alertContainer.classList.remove("scale-in-center")
        alertContainer.classList.add("scale-down-center")
        overlay.style.display = "none"
        document.body.style.overflow = "auto"
        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        alertHideTimeout = setTimeout(() => {
            alertContainer.style.display = "none";
            alertHideTimeout = null
            checkIfWordAlreadyInFolder()
        }, 400);
    }
}

function checkIfWordAlreadyInFolder() {
    let folderMatch = []

    document.querySelectorAll("input[type='checkbox']").forEach(checkbox => {
        folderMatch.push(folders.find(item => item.id === checkbox.id))
        console.log(folderMatch)
        let wordID = Number(starSelected.closest(".word").dataset.wordId)
        console.log(wordID)

        folderMatch.forEach(folder => {
            let wordIDsArray = folder.wordIDs
            console.log(wordIDsArray)

            if (wordIDsArray.includes(wordID)) {
                checkbox.checked = true
                
            } else {
                checkbox.checked = false
                // starSelected.src = "../icons/star.svg"
            }
        });
    })
}

function updateFolderList() {
    if (folders !== null) {
        savedFolders.forEach((folder) => {
            let folderName = folder.name
            let folderId = folder.id
            // console.log(element.name)

            let folderSpan = document.createElement("span")
            let labelFolderName = document.createElement("label")
            let inputCheckbox = document.createElement("input")

            folderSpan.classList.add("folder-span")
            inputCheckbox.setAttribute("type", "checkbox")
            inputCheckbox.setAttribute("id", folderId)
            inputCheckbox.setAttribute("onclick", "addCheckboxIDToArray()")
            labelFolderName.textContent = `${folderName} `
            labelFolderName.setAttribute("for", folderId)
            labelFolderName.appendChild(inputCheckbox)
            folderSpan.appendChild(labelFolderName)

            // console.log(folderSpan)

            folderEmptySpan.style.display = "none"
            folderList.appendChild(folderSpan)
        })
    }
    else if (folders === null) {
        folderEmptySpan.style.display = "flex"
    }
}

function addCheckboxIDToArray() {
    selectedCheckboxesId = []
    checkboxes = document.querySelectorAll("input[type='checkbox']")

    checkboxes.forEach(checkbox => {
        if (checkbox.checked === true) {
            selectedCheckboxesId.push(checkbox.id)
        }
    })
    console.log(checkboxes)
    console.log(selectedCheckboxesId)
}

// console.log(checkboxes)

function checkingCheckboxes() {
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            addCheckboxIDToArray()
        })
    })
}

function addWord() {
    let wordID = Number(starSelected.closest(".word").dataset.wordId) // ID слова з контейнера зі словом
    let folderIDs = [] // масив з ІД усіх папок

    selectedCheckboxesId.forEach(checkboxID => {
        folderIDs.push(folders.find(item => item.id === checkboxID))
    }); // перебираємо ІД чекнутих чекбоксів і додаємо в масив folderIDs папки, чиї ІД збігаються з ІД папок у головному масиві з папками folders

    console.log(wordID)
    console.log(folderIDs)

    folderIDs.forEach(folderID => {
        let wordIDs = folderID.wordIDs

        if (wordIDs.includes(wordID) === false) {
            wordIDs.push(wordID)
            let foldersData = JSON.stringify(folders)
            localStorage.setItem("folders", foldersData)
            console.log(wordIDs)
        }
    })
    discard()
}

function generateId() {
    const bytes = crypto.getRandomValues(new Uint8Array(16))

    return Array.from(bytes, byte =>
        byte.toString(16).padStart(2, "0")
    ).join("")
}

function createTempFolder() {
    folders.push({
        "id": generateId(),
        "name": "Нова папка",
        "style": "yellow",
        "wordIDs": []
    })

    let foldersData = JSON.stringify(folders)
    localStorage.setItem("folders", foldersData)

    addCheckboxIDToArray()
    checkingCheckboxes()
    updateFolderList()

    checkboxes = document.querySelectorAll("input[type='checkbox']")
    console.log(checkboxes)
    console.log("Selected checkboxes: " + selectedCheckboxesId)
}