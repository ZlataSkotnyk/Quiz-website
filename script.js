var quizForm = document.getElementById('quizForm');
var resultDiv = document.getElementById('result');

var correctAnswers = {
    q1: 'c',
    q2: 'b',
    q3: 'c',
    q4: 'b',
    q5: 'b',
    q6: 'b',
    q7: 'a',
    q8: 'c',
    q9: 'b',
    q10: 'b'
};

function checkAnswers() {
    var userScore = 0;
    var formData = new FormData(quizForm);

    for (var pair of formData.entries()) {
        var questionName = pair[0];
        var userAnswer = pair[1].trim().toLowerCase();
        if (correctAnswers[questionName] === userAnswer) {
            userScore += 1;
        }
    }

    resultDiv.textContent = 'You got ' + userScore + ' out of 10 correct!';
}

quizForm.addEventListener('submit', function (event) {
    event.preventDefault();
    checkAnswers();
});