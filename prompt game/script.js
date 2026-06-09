let generatedNumber = (Math.round(Math.random() * 100))

console.log(generatedNumber);

startGame()



function startGame(){
    let attempts = 4

    let guessedNumbernc = prompt(`Guess a random Number from 1 to 100, ${attempts} attempts left`)

    let guessedNumberc = Number(guessedNumbernc)

    if (isNaN(guessedNumberc))  {
        alert(`Only numbers u dmbahh`)
        return
    }

    if (generatedNumber == guessedNumberc)  {
        alert(`You are correct`)
        return
    }
        else if (generatedNumber !== guessedNumberc) {
        attempts -= 1
        
            if (generatedNumber > 50) {
                let greaterThan50 = prompt(`Number is greater than 50, ${attempts} attempts left`)
                attempts -= 1
                if (greaterThan50 == generatedNumber) {
                    alert(`You are correct`)
                    return
                }
                else if (greaterThan50 < 50) {
                    alert(`You dmbahh nga`)
                    return
                }
                else if (generatedNumber > greaterThan50){
                    let greaterThan50two = prompt(`Number is greater than ${greaterThan50}, ${attempts} attempts left`)
                    attempts -= 1
                    if (generatedNumber > greaterThan50two ) {
                        let greaterThan50three = prompt(`Number is greater than ${greaterThan50two}, ${attempts} attempts left`)
                        if (greaterThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (greaterThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (generatedNumber < greaterThan50two) {
                        let greaterThan50three = prompt(`Number is less than ${greaterThan50two}, ${attempts} attempts left`)
                        if (greaterThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (greaterThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (greaterThan50 == generatedNumber) {
                    alert(`You are correct`)
                    return
                }
                }
                else if (generatedNumber < greaterThan50) {
                    let greaterThan50two = prompt(`Number is less than ${greaterThan50}, ${attempts} attempts left`)
                    attempts -= 1
                    if (generatedNumber > greaterThan50two ) {
                        let greaterThan50three = prompt(`Number is greater than ${greaterThan50two}, ${attempts} attempts left`)
                        if (greaterThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (greaterThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (generatedNumber < greaterThan50two) {
                        let greaterThan50three = prompt(`Number is less than ${greaterThan50two}, ${attempts} attempts left`)
                        if (greaterThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (greaterThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (greaterThan50 == generatedNumber) {
                    alert(`You are correct`)
                    return
                }
                }
            }
            else if (generatedNumber < 50) {
                let lessThan50 = prompt(`Number is less than 50, ${attempts} attempts left`)
                attempts -= 1
                if (lessThan50 == generatedNumber) {
                    alert(`You are correct`)
                    return
                }
                else if (lessThan50 > 50) {
                    alert(`You dmbahh nga`)
                    return
                }
                else if (generatedNumber > lessThan50) {
                    let lessThan50two = prompt(`Number is greater than ${lessThan50}, ${attempts} attempts left`)
                    attempts -= 1
                    if (generatedNumber > lessThan50two) {
                        let lessThan50three = prompt(`Number is greater than ${lessThan50two}, ${attempts} attempts left`)
                        if (lessThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (lessThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (generatedNumber < lessThan50two) {
                        let lessThan50three = prompt(`Number is less than ${lessThan50two}, ${attempts} attempts left`)
                        if (lessThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (lessThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (greaterThan50 == generatedNumber) {
                    alert(`You are correct`)
                    return
                }
                }
                else if (generatedNumber < lessThan50) {
                    let lessThan50two = prompt(`Number is less than ${lessThan50}, ${attempts} attempts left`)
                    attempts -= 1
                    if (generatedNumber > lessThan50two) {
                        let lessThan50three = prompt(`Number is greater than ${lessThan50two}, ${attempts} attempts left`)
                        if (lessThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (lessThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (generatedNumber < lessThan50two) {
                        let lessThan50three = prompt(`Number is less than ${lessThan50two}, ${attempts} attempts left`)
                        if (lessThan50three == generatedNumber) {
                            alert(`You are correct`)
                        }
                        else if (lessThan50three !== generatedNumber) {
                            alert(`You failed, the Number was ${generatedNumber}`)
                        }
                    }
                    else if (lessThan50 == generatedNumber) {
                    alert(`You are correct`)
                    return
                }
                }
                else{
                    alert(`check2`)
                }
            }
        }
}