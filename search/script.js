
let dropdownMenu = document.getElementById("dropdown-menu")
let dropdownBtn = document.getElementById("search-dropdown")
let overlay = document.getElementById("overlay")

let allElements = [
    document.querySelector("h1"),
    document.querySelector("#word-search"),
    document.querySelector(".results-container"),
    document.querySelector("footer"),
    document.querySelector(".filters")
]

let searchIDCheckboxes = []

// console.log(allElements)

let isOpened = 0
let alertShown = 0

dropdownBtn.addEventListener("click", () => {
    if (isOpened == 0) {
        isOpened = 1

        dropdownMenu.style.display = "flex"
        dropdownMenu.classList.remove("scale-down-right")
        dropdownMenu.classList.add("scale-up-right")
        dropdownBtn.style.borderRadius = "25px 25px 0px 0px";
        overlay.style.display = "unset"

        allElements.forEach((element) => {
            if (element) {
                element.classList.add("blured")
                element.classList.remove("unblured")
            }
        })
    }
    else if (isOpened == 1) {
        isOpened = 0
        dropdownMenu.classList.remove("scale-up-right")
        dropdownMenu.classList.add("scale-down-right")
        dropdownBtn.style.borderRadius = "25px"
        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        setTimeout(() => {
            dropdownMenu.style.display = "none";
        }, 400);
    }
})

overlay.addEventListener("click", () => {
    if (isOpened == 1) {
        isOpened = 0
        dropdownMenu.classList.remove("scale-up-right")
        dropdownMenu.classList.add("scale-down-right")
        dropdownBtn.style.borderRadius = "25px"
        overlay.style.display = "none"
        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        setTimeout(() => {
            dropdownMenu.style.display = "none";
        }, 400);

        dropdownBtn.style.borderRadius = "25px";
    }
    if (alertShown === 1) {
        alertShown = 0

        alertContainer.classList.remove("scale-in-center")
        alertContainer.classList.add("scale-down-center")
        overlay.style.display = "none"
        overlay.style.display = "none"
        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        dropdownBtn.classList.remove("blured")
        dropdownBtn.classList.add("unblured")

        setTimeout(() => {
            alertContainer.style.display = "none";
        }, 400);
    }
})

function updateMargin() {
    const width = window.innerWidth; // Tracks viewport width

    let finalMargin = (width - (width / 100 * 90)) / 1.95

    if (width <= 768) {
        dropdownMenu.style.marginRight = finalMargin + 'px';
    }
}
// 3. Add event listener for screen resizing
window.addEventListener('resize', updateMargin);
// 4. Run the function once initially to set the correct starting margin
updateMargin();

// ВИПАДНЕ МЕНЮ

let checkboxFilters = document.querySelectorAll("input[type='checkbox']")
console.log(checkboxFilters)

let spanFilters = document.querySelectorAll(".filters>span")

spanFilters.forEach(filter => {
    filter.addEventListener("click", () => {
        const activeCount = document.querySelectorAll(
            "#option-container input:checked"
        ).length

        if (activeCount <= 1) {
            return
        }

        filter.style.display = "none"
        let filterID = filter.id
        let filterIDResult = filterID.replace(/-filter$/, "")
        console.log(filterIDResult)
        document.getElementById(filterIDResult).checked = false

        updateFiltersState()
        addCheckboxIDToArray()
        updateSearchResults()
    })
});

checkboxFilters.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        console.log(`${checkbox.name} is now ${checkbox.checked ? 'checked' : 'unchecked'}`);

        let activeCount = document.querySelectorAll(
            "#option-container input:checked"
        ).length

        if (activeCount === 0) {
            checkbox.checked = true
        }

        updateFiltersState()
        updateSearchResults()
    });
});

function updateFiltersState() {
    let checkedCheckboxes = 0
    checkboxFilters.forEach(checkedCheckbox => {
        if (checkedCheckbox.checked) {
            checkedCheckboxes += 1
        }
        else {
            checkedCheckboxes += 0
        }
    });
    console.log(checkedCheckboxes)

    if (checkedCheckboxes >= 1) {
        document.getElementById("filters").style.display = "flex"
    }
    else if (checkedCheckboxes < 1) {
        document.getElementById("filters").style.display = "none"
    }

    checkboxFilters.forEach(filterSelected => {
        if (filterSelected.checked == true) {
            document.querySelector(`.filters>span#${filterSelected.id}-filter`).style.display = "flex"
        }
        else if (filterSelected.checked == false) {
            document.querySelector(`.filters>span#${filterSelected.id}-filter`).style.display = "none"
        }
    });
}

// ПОШУК СЛІВ

let searchBar = document.getElementById("word-search")

searchBar.addEventListener("click", () => {
    searchBar.select()
})

let resultContainer = document.getElementById("resultContainer")

function addCheckboxIDToArray() {
    searchIDCheckboxes = []
    checkboxFilters.forEach(checkboxID => {
        if (checkboxID.checked === true) {
            let searchFilterID = checkboxID.id
            let searchFilterIDResult = searchFilterID.replace(/-checkbox$/, "")
            searchIDCheckboxes.push(`${searchFilterIDResult}`)
        }
    })
    console.log("Назви фільтрів: " + searchIDCheckboxes)
}

checkboxFilters.forEach(searchID => {
    searchID.addEventListener('change', () => {
        addCheckboxIDToArray()
        updateSearchResults()
    });
});

addCheckboxIDToArray()

// ТЕСТ ПОШУК

// const words = [
//     {
//         "word": "Абетка", "part_of_speech": "Іменник", "synonyms": ["Азбука"]
//     },
//     {
//         "word": "Барвистий", "part_of_speech": "Прикметник", "synonyms": ["Різнобарвний"]
//     },
//     {
//         "word": "Туга", "part_of_speech": "Іменник", "synonyms": ["Сум"]
//     },
//     {
//         "word": "Сум", "part_of_speech": "Іменник", "synonyms": ["Туга"]
//     },
//     {
//         "word": "Чарівний", "part_of_speech": "Прикметник", "synonyms": ["Казковий"]
//     },
//     {
//         "word": "Одвірок", "part_of_speech": "Іменник", "synonyms": ["Відвірок"]
//     },
//     {
//         "word": "Трутень", "part_of_speech": "Іменник", "synonyms": ["Дармоїд"]
//     },
//     {
//         "word": "Мучний", "part_of_speech": "Прикметник", "synonyms": ["Борошняний"]
//     },
//     {
//         "word": "Балаканина", "part_of_speech": "Іменник", "synonyms": ["Балачки"]
//     },
//     {
//         "word": "Загонич", "part_of_speech": "Іменник", "synonyms": ["Гучок"]
//     },
//     {
//         "word": "Винозорий", "part_of_speech": "Іменник", "synonyms": ["Далекозорий"]
//     },
//     {
//         "word": "Тлумачний", "part_of_speech": "Іменник", "synonyms": ["Пояснювальний"]
//     },
//     {
//         "word": "Осіяний", "part_of_speech": "Прикметник", "synonyms": ["Сонцеясний"]
//     },
//     {
//         "word": "П'ята", "part_of_speech": "Прикметник", "synonyms": ["П'ятка"]
//     },
//     {
//         "word": "Точний", "part_of_speech": "Іменник", "synonyms": ["Прецизийний"]
//     }
// ]

let words = []

fetch("../main/words.json")
    .then(res => res.json())
    .then(data => {
        words = data;
        console.log(words)
    })

searchBar.addEventListener("input", () => {
    updateSearchResults()
})

let cleanWord
let linkToGorohHTML

let continueBtn = document.getElementById("continueBtn")

function updateSearchResults() {
    let searchBarInput = searchBar.value.trim().toLowerCase()
    console.log(searchBarInput)

    if (searchBarInput === "") {
        resultContainer.innerHTML = "<span class='result-alert'>Введи слово для пошуку.</span>"
        return
    }

    const baseWords = []

    words.forEach(record => {
        let isInclude = false

        searchIDCheckboxes.forEach(filter => {
            let value = record[filter]

            if (Array.isArray(value)) {
                value.forEach(synonym => {
                    if (synonym.toLowerCase().includes(searchBarInput)) {
                        isInclude = true
                    }
                })
            }
            else if (typeof value === "string") {
                if (value.toLowerCase().includes(searchBarInput)) {
                    isInclude = true
                }
            }
        })

        if (isInclude === true) {
            baseWords.push(record)
        }
    })

    resultContainer.innerHTML = ""

    for (let i = 0; i < baseWords.length; i++) {
        let wordIsMatch = searchIDCheckboxes.includes("word") &&
            baseWords[i].word.toLowerCase().includes(searchBarInput)
        let partOfSpeechIsMatch = searchIDCheckboxes.includes("part_of_speech") &&
            baseWords[i].part_of_speech.toLowerCase().includes(searchBarInput)

        let wordClass = wordIsMatch ? "match" : ""
        let partOfSpeechClass = partOfSpeechIsMatch ? "match" : ""
        // 

        let synonymsSpan = ""

        baseWords[i].synonyms.forEach((synonym, index) => {
            let synonymsIsMatch = searchIDCheckboxes.includes("synonyms") && synonym.toLowerCase().includes(searchBarInput)
            let synonymsClass = synonymsIsMatch ? "match" : ""

            synonymsSpan += `<span class="${synonymsClass}">${synonym}</span>`

            if (index < baseWords[i].synonyms.length - 1) {
                synonymsSpan += ", "
            }
        })

        // cleanWord = baseWords[i].word.replace(/[\u0301]/g, "");
        // linkToGorohHTML = `https://goroh.pp.ua/%D0%A2%D0%BB%D1%83%D0%BC%D0%B0%D1%87%D0%B5%D0%BD%D0%BD%D1%8F/${cleanWord}`;

        resultContainer.innerHTML += `<div class="result">
            <span class="result-arrow-link" onclick="showAlert(this)"><img src="../icons/arrow_upward.svg" alt="arrow-up"></span>
            <span class="word-span ${wordClass}">${baseWords[i].word}</span>
            <span class='result-label'><b>Частина мови: </b><span class='${partOfSpeechClass}'>${baseWords[i].part_of_speech}</span></span>
            <span class='result-label'><b>Синоніми: </b><span>${synonymsSpan}</span></span>
        </div>`
    }

    if (baseWords.length == 0) {
        resultContainer.innerHTML = "<span class='result-alert'>Не вдалося знайти слово за цим пошуковим запитом</span>"
    }

    console.log(baseWords)
}

// КНОПКИ ПОПЕРЕДЖЕННЯ

let alertContainer = document.getElementById("alert_container")

function showAlert(element) {
    if (alertShown === 0) {
        alertShown = 1
        console.log(alertShown)

        let resultContainer = element.closest(".result")
        console.log(resultContainer)

        let actualWordSpan = resultContainer.querySelector(".word-span").textContent
        console.log(actualWordSpan)

        cleanWord = actualWordSpan.replace(/[\u0301]/g, "");
        linkToGorohHTML = `https://goroh.pp.ua/%D0%A2%D0%BB%D1%83%D0%BC%D0%B0%D1%87%D0%B5%D0%BD%D0%BD%D1%8F/${cleanWord}`;

        alertContainer.classList.remove("scale-down-center")
        alertContainer.classList.add("scale-in-center")
        alertContainer.style.display = "flex"
        overlay.style.display = "unset"

        continueBtn.innerHTML = `<a href="${linkToGorohHTML}" target='_blank' rel="noopener noreferrer">Продовжити</a>`

        allElements.forEach((element) => {
            if (element) {
                element.classList.add("blured")
                element.classList.remove("unblured")
            }
        })

        dropdownBtn.classList.add("blured")
        dropdownBtn.classList.remove("unblured")

    }
}

function discardLink() {
    if (alertShown === 1) {
        alertShown = 0
        console.log(alertShown)

        alertContainer.classList.remove("scale-in-center")
        alertContainer.classList.add("scale-down-center")
        overlay.style.display = "none"

        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        dropdownBtn.classList.remove("blured")
        dropdownBtn.classList.add("unblured")

        setTimeout(() => {
            alertContainer.style.display = "none";
        }, 400);
    }
}

function continueLink() {
    if (alertShown === 1) {
        alertShown = 0
        console.log(alertShown)

        alertContainer.classList.remove("scale-in-center")
        alertContainer.classList.add("scale-down-center")
        overlay.style.display = "none"

        allElements.forEach((element) => {
            if (element) {
                element.classList.remove("blured")
                element.classList.add("unblured")
            }
        })

        dropdownBtn.classList.remove("blured")
        dropdownBtn.classList.add("unblured")

        setTimeout(() => {
            alertContainer.style.display = "none";
        }, 400);

        alertContainer.style.display = "none"
    }
}