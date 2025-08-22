function analyzeData() {

    const userName = document.getElementById('userName').value || 'Guest';
    const userNumber = parseFloat(document.getElementById('userNumber').value) || 0;
    const userSentence = document.getElementById('userSentence').value || 'No sentence provided';
    const fruit1 = document.getElementById('fruit1').value || 'Apple';
    const fruit2 = document.getElementById('fruit2').value || 'Banana';
    const fruit3 = document.getElementById('fruit3').value || 'Orange';

    const BASE_NUMBER = 10;
    const sum = BASE_NUMBER + userNumber;
    const difference = BASE_NUMBER - userNumber;
    const product = BASE_NUMBER * userNumber;
    const quotient = userNumber !== 0 ? (BASE_NUMBER / userNumber).toFixed(2) : 'Cannot divide by zero';

    const upperCase = userSentence.toUpperCase();
    const lowerCase = userSentence.toLowerCase();

    let numberStatusIf = '';
    if (userNumber > 0) {
        numberStatusIf = 'Positive';
    } else if (userNumber < 0) {
        numberStatusIf = 'Negative';
    } else {
        numberStatusIf = 'Zero';
    }

    const numberStatusTernary = userNumber > 0 ? 'Positive' : (userNumber < 0 ? 'Negative' : 'Zero');

    let forLoopOutput = '';
    for (let i = 1; i <= userNumber; i++) {
        forLoopOutput += i + (i < userNumber ? ', ' : '');
        if (i > 50 && userNumber > 50) {
            forLoopOutput += '... (truncated at 50)';
            break;
        }
    }

    function greetUser(name) {
        return `Hello, ${name}!`;
    }

    const favoriteFruits = [fruit1, fruit2, fruit3];

    document.getElementById('greetingResult').textContent = greetUser(userName);
    document.getElementById('arithmeticResult').innerHTML = `
        Sum: ${BASE_NUMBER} + ${userNumber} = ${sum}<br>
        Difference: ${BASE_NUMBER} - ${userNumber} = ${difference}<br>
        Product: ${BASE_NUMBER} × ${userNumber} = ${product}<br>
        Quotient: ${BASE_NUMBER} ÷ ${userNumber} = ${quotient}
    `;
    document.getElementById('stringResult').innerHTML = `
        Original: "${userSentence}"<br>
        UPPERCASE: "${upperCase}"<br>
        lowercase: "${lowerCase}"
    `;
    document.getElementById('numberCheckResult').innerHTML = `
        If Statement: ${numberStatusIf}<br>
        Ternary Operator: ${numberStatusTernary}
    `;
    document.getElementById('forLoopResult').textContent = forLoopOutput || 'Please enter a positive number greater than 0';
    document.getElementById('fruitsResult').textContent = `Your favorite fruits: ${favoriteFruits.join(', ')}`;

    startCountdown();
    
    document.getElementById('results').classList.remove('hidden');
    
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

function startCountdown() {
    const countdownElement = document.getElementById('whileLoopResult');
    let count = 5;
    
    countdownElement.textContent = '';
    
    const countdownInterval = setInterval(() => {
        if (count > 0) {
            countdownElement.textContent = count.toString();
            count--;
        } else {
            clearInterval(countdownInterval);
            countdownElement.textContent = 'Countdown complete!';
        }
    }, 1000); 
}

const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            analyzeData();
        }
    });
});
