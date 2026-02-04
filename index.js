class Question {
    constructor(question, correct, ans1, ans2, ans3, ans4) {
        this.question = question
        this.correct = correct
        this.answers = [
            ans1, ans2, ans3, ans4, correct
        ]
    }
}

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function generateQuestion() {
    const num1 = getRandomNumber(10, 50)
    const num2 = getRandomNumber(1, 20)

    const correctAnswer = num1 + num2

    const wrongAnswers = new Set()
    while (wrongAnswers.size < 4) {
        const wrong = getRandomNumber(correctAnswer - 20, correctAnswer + 20)
        if (wrong != correctAnswer) {
            wrongAnswers.add(wrong)
        }
    }

    const wrongAnswersArray = Array.from(wrongAnswers)
    return new Question(
        `${num1} + ${num2}`,
        correctAnswer,
        wrongAnswersArray[0],
        wrongAnswersArray[1],
        wrongAnswersArray[2],
        wrongAnswersArray[3]
    )
}

question_array = []

for (let i = 0; i < 30; i ++) {
    question_array.push(generateQuestion())
}

let question = document.getElementById('math-expr')
let answers = document.getElementById('answer-container').children

let correctly_answered = 0
let incorrectly_answered = 0

let question_num = 0

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function next() {
    question.innerHTML = question_array[question_num]['question']
   
    let shuffleArray = shuffle([...question_array[question_num]['answers']])
    console.log('shuffle : ',shuffleArray);
    for (let i = 0; i < 5; i ++) {
        answers[i].innerHTML = shuffleArray[i]
    }
}

for (let i = 0; i < 5; i ++) {
    answers[i].addEventListener('mouseover', function() {
        answers[i].style.backgroundColor = 'teal'
    })
    answers[i].addEventListener('mouseout', function() {
        answers[i].style.backgroundColor = 'aqua'
    })
    answers[i].addEventListener('click', function() {
        if (answers[i].innerHTML == question_array[question_num]['correct']) {
            answers[i].style.backgroundColor = 'lime'
            correctly_answered ++
        }
        else {
            answers[i].style.backgroundColor = 'red'
            incorrectly_answered ++
        }
        question_num ++
        next()
        setTimeout(function() {answers[i].style.backgroundColor = 'aqua'}, 500)
    })
}

next()

function result() {
    document.getElementById('correct').innerHTML = correctly_answered
    document.getElementById('incorrect').innerHTML = incorrectly_answered
    document.getElementById('qna').style.display = 'none'
    document.getElementById('result').style.display = 'block'
}

function startQuiz() {
    document.getElementById('onboarding').style.display = 'none'
    document.getElementById('qna').style.display = 'block'
    setTimeout(result, 10000)
}