// HTML উপাদানগুলো সিলেক্ট করা হচ্ছে
const prevOperandEl = document.getElementById('prevOperand');
const currentOperandEl = document.getElementById('currentOperand');


let currentOperand = '0';
let prevOperand = '';
let operator = null;
let shouldResetScreen = false;


function updateDisplay() {
 currentOperandEl.textContent = currentOperand;
 prevOperandEl.textContent = prevOperand ? `${prevOperand} ${operator}` : '\u00A0';
}


function inputNumber(num) {
 if (shouldResetScreen) {
   currentOperand = '';
   shouldResetScreen = false;
 }
 if (num === '0' && currentOperand === '0') return;
 if (currentOperand === '0') {
   currentOperand = num;
 } else {
   currentOperand += num;
 }
}


function inputDecimal() {
 if (shouldResetScreen) {
   currentOperand = '0';
   shouldResetScreen = false;
 }
 if (!currentOperand.includes('.')) {
   currentOperand += '.';
 }
}


function chooseOperator(op) {
 if (operator !== null && !shouldResetScreen) {
   compute();
 }
 prevOperand = currentOperand;
 operator = op;
 shouldResetScreen = true;
}


function compute() {
 const prev = parseFloat(prevOperand);
 const current = parseFloat(currentOperand);
 if (isNaN(prev) || isNaN(current)) return;
 let result;
 switch (operator) {
   case '+': result = prev + current; break;
   case '−': result = prev - current; break;
   case '×': result = prev * current; break;
   case '÷': result = current === 0 ? NaN : prev / current; break;
   default: return;
 }
 currentOperand = trimResult(result);
 operator = null;
 prevOperand = '';
 shouldResetScreen = true;
}


function trimResult(num) {
 if (isNaN(num)) return 'Error';
 return parseFloat(num.toFixed(10)).toString();
}


function clearAll() {
 currentOperand = '0';
 prevOperand = '';
 operator = null;
 shouldResetScreen = false;
}


function negate() {
 if (currentOperand === '0') return;
 currentOperand = currentOperand.startsWith('-') ? currentOperand.slice(1) : '-' + currentOperand;
}


function percent() {
 currentOperand = trimResult(parseFloat(currentOperand) / 100);
}


document.querySelectorAll('button').forEach(button => {
 button.addEventListener('click', () => {
   const action = button.dataset.action;
   const value = button.dataset.value;
   switch (action) {
     case 'number': inputNumber(value); break;
     case 'decimal': inputDecimal(); break;
     case 'operator': chooseOperator(value); break;
     case 'equals': compute(); break;
     case 'clear': clearAll(); break;
     case 'negate': negate(); break;
     case 'percent': percent(); break;
   }
   updateDisplay();
 });
});


window.addEventListener('keydown', (e) => {
 if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
 else if (e.key === '.') inputDecimal();
 else if (e.key === '+') chooseOperator('+');
 else if (e.key === '-') chooseOperator('−');
 else if (e.key === '*') chooseOperator('×');
 else if (e.key === '/') {
   e.preventDefault();
   chooseOperator('÷');
 }
 else if (e.key === 'Enter' || e.key === '=') compute();
 else if (e.key === 'Backspace') {
   currentOperand = currentOperand.length > 1 ? currentOperand.slice(0, -1) : '0';
 }
 else if (e.key === 'Escape') clearAll();
 else return;
 updateDisplay();
});


updateDisplay();
