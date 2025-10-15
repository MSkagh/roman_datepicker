
class ToManyConsecutiveNumeralsError extends Error {
    constructor(message = "", ...args) {
        super(message, ...args);
        this.message = message;
    }
}
class NotModernRomanError extends Error {
    constructor(message = "", ...args) {
        super(message, ...args);
        this.message = message;
    }
}
class MoreThanOneSubtractionError extends Error {
    constructor(message = "", ...args) {
        super(message, ...args);
        this.message = message;
    }
}
class InvalidDayDateError extends Error {
    constructor(message = "", ...args) {
        super(message, ...args);
        this.message = message;
    }
}
class InvalidMonthDateError extends Error {
    constructor(message = "", ...args) {
        super(message, ...args);
        this.message = message;
    }
}
class NonRomanNumeralsError extends Error {
    constructor(message = "", ...args) {
        super(message, ...args);
        this.message = message;
    }
}
const romanTointMap = {
    'i': 1,
    'v': 5,
    'x': 10,
    'l': 50,
    'c': 100,
    'd': 500,
    'm': 1000,
}

const monthsMap = {
    1: 'January',
    2: 'February',
    3: 'March',
    4: 'April',
    5: 'May',
    6: 'June',
    7: 'July',
    8: 'August',
    9: 'September',
    10: 'October',
    11: 'November',
    12: 'December',
}

const convertToArabicNumber = (roman) => {
    if (!romanTointMap[roman]) throw new NonRomanNumeralsError("Thats not roman numerals")
    return romanTointMap[roman]
}



const clearForm = () => {
    document.getElementById("roman_day").value = ''
    document.getElementById("roman_month").value = ''
    document.getElementById("roman_year").value = ''
}

document.getElementById("date_form").addEventListener("submit", (e) => onSubmit(e))
document.getElementById("roman_day").addEventListener("input", (e) => onInput1(e))
document.getElementById("roman_month").addEventListener("input", (e) => onInput2(e))
document.getElementById("roman_year").addEventListener("input", (e) => onInput3(e))

function onInput1(e) {
    clearHints(0)
    if (e.target.value == "") return
    try {
        validateDay(parseRomanNumeral(e.target.value))
    } catch (err) {
        document.getElementById("hint1").textContent = err.message
    }
}

function onInput2(e) {
    clearHints(1)
    if (e.target.value == "") return
    try {
        validateMonth(parseRomanNumeral(e.target.value))
    } catch (err) {
        document.getElementById("hint2").textContent = err.message
    }
}

function onInput3(e) {
    clearHints(2)
    if (e.target.value == "") return
    try {
        parseRomanNumeral(e.target.value)
    } catch (err) {
        document.getElementById("hint3").textContent = err.message
    }
}
const clearHints = (i) => {
    document.querySelectorAll(".hint")[i].textContent = ""
}

function onSubmit(e) {
    e.preventDefault()
    try {
        const day = parseRomanNumeral(document.getElementById("roman_day").value)
        const month = parseRomanNumeral(document.getElementById("roman_month").value)
        const year = parseRomanNumeral(document.getElementById("roman_year").value)
        if (validateDay(day) && validateMonth(month)) {
            showConfirmationModal(day, month, year)
        }
    }
    catch (err) {
        showErrorMessage(err.message)
    }
    clearForm()
}
const validateDay = (number) => {
    if (number < 1 || number > 32) throw new InvalidDayDateError("Number is to high")
    return true
}
const validateMonth = (number) => {
    if (number > 0 && number < 13) return true
    throw new InvalidMonthDateError("Number is to high")
}

const showErrorMessage = (message) => {
    document.querySelector('.error_message__content').textContent = message
    document.getElementById("error_message").showModal()
}

const showConfirmationModal = (day, month, year) => {
    ordinalSuffix = 'th'
    if (day == 1) ordinalSuffix = "st"
    if (day == 2) ordinalSuffix = "nd"
    if (day == 3) ordinalSuffix = "rd"
    document.querySelector("#confirmation").showModal()
    document.getElementById("parsed_day").textContent = day + ordinalSuffix
    document.getElementById("parsed_month").textContent = monthsMap[month]
    document.getElementById("parsed_year").textContent = year
}

/**
 * @throws {ToManyConsecutiveNumeralsError, NotModernRomanError,MoreThanOneSubtractionError}
 * @param {string} romanNumeral 
 * @returns {boolean}
 */
const validateRomanNumeral = (romanNumeral) => {
    const lowercase = romanNumeral.toLowerCase()
    const romanArray = lowercase.split("");
    let total = 0
    // Set the ceiling to (result + the next value) to enforce proper rules (Modern Roman Numbers)
    let ceiling = Infinity
    // Count goes up when seeing the same numeral repeated, no more than 3 is allowed (Subtractive Roman Model)
    let count = 0
    let previousRomanNumeral = ""
    for (let i = 0; i < romanArray.length; i++) {
        currentRomanNumeral = romanArray[i]
        currentValue = convertToArabicNumber(romanArray[i])
        nextValue = romanArray[i + 1] ? convertToArabicNumber(romanArray[i + 1]) : 0;

        // If the next value is higher, substract the current value from it and add it to the total
        if (nextValue > currentValue) {
            total += nextValue - currentValue
            ceiling = total + currentValue
            // Jump one step over in the itteration as there is always only one possible substractor for a roman numeral
            count = 1
            i++
        }
        else {
            total += currentValue
        }

        //Handle numeral counting and error
        previousRomanNumeral == currentRomanNumeral ? count++ : count = 1;
        if (count > 3) {
            throw new ToManyConsecutiveNumeralsError("More than 3 consecutive numerals")
        }

        if (nextValue > currentValue && count > 1) {
            console.log(currentValue + " ||| " + nextValue)
            throw new MoreThanOneSubtractionError("Only one subtractor is allowed")
        }
        //Enforce ceiling 
        if (total >= ceiling) {
            throw new NotModernRomanError("Does not follow Modern Roman format")
        }
        previousRomanNumeral = romanArray[i]
    }
    return true
}

/**
 * Parses a string of roman numerals according to the rules of subtractive modern roman numerals
 * @param {string} romanNumeral
 * @returns {int}
 */
const parseRomanNumeral = (romanNumeral) => {
    if (!validateRomanNumeral(romanNumeral)) return
    const lowercase = romanNumeral.toLowerCase()
    const romanArray = lowercase.split("");
    let total = 0
    for (let i = 0; i < romanArray.length; i++) {
        currentValue = convertToArabicNumber(romanArray[i])
        nextValue = romanArray[i + 1] ? convertToArabicNumber(romanArray[i + 1]) : 0;
        // If the next value is higher, substract the current value from it and add it to the total
        if (nextValue > currentValue) {
            total += nextValue - currentValue
            ceiling = total + currentValue
            // Jump one step over in the itteration as there is always only one possible substractor for a roman numeral
            i++
        }
        else {
            total += currentValue
        }
    }
    return total
}

const parseRomanNumeralTest = (roman, awnser) => {
    console.log("")
    console.log("Original roman numeral: " + roman)
    try {
        testresult = parseRomanNumeral(roman)
        console.log(`Test result: ${testresult == awnser}`)
        console.log(`Got: ${testresult}, was looking for: ${awnser}`)
    }
    catch (err) {
        console.log("Error: " + err.message)
    }

}
parseRomanNumeralTest("MMxxviii", 2028)
parseRomanNumeralTest("XIV", 14)
parseRomanNumeralTest("LXXIX", 79)
parseRomanNumeralTest("CCXXV", 225)
parseRomanNumeralTest("DCCCXLV", 845)
parseRomanNumeralTest("MMXXII", 2022)
parseRomanNumeralTest("XCX", "invalid input")
parseRomanNumeralTest("iiii", "invalid input")




// Rule 1: Repetition Means Addition
// If a symbol is repeated, the values are added.

// Rule 2: Some Symbols Are Never Repeated
// V L D cannot be subsequent

// Rule 3: When Should I Add?
// when you see a smaller or equal number is on the right of a larger one, you add.

// Rule 4: When Should I Subtract?
// When you see a smaller number is on the left of a larger one, you subtract.
// you cannot subtract more than one value (symbol) from a Roman numeral

// Rule 5: Don’t Repeat More Than Three Times
// Symbols cannot be repeated more than three times in a row.
// The reasoning behind this is similar to the symbols V, L, D never being repeated at all.

// Rule 6: How to Write Really Large Numbers With Roman Numerals
// The above rules mean that the largest number that could be formed with Roman numerals is 3,999, which is MMMCMXCIX.
// However, the Romans have developed a system of drawing bars above the symbols to represent greater numbers. In the Roman system, numbers greater than 1000 (M) are formed by placing a line/dash over the symbol. The bar placed over a given number multiplies its value by 1000.