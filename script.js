const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let answer = '';


function toJsExpr(expr) {
  return expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\^/g, '**');
}

function safeEval(expr) {
  if (!expr) return 0;
  return eval(toJsExpr(expr));
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value ?? button.textContent;


    if (value === 'AC') {
      currentInput = '';
      display.value = '';
      return;
    }


    if (value === 'EC') {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
      return;
    }


    if (value === '=') {
      try {
        currentInput = safeEval(currentInput);
        answer = currentInput;
        display.value = currentInput;
      } catch {
        display.value = 'Error';
        currentInput = '';
      }
      return;
    }

     if (value === 'ans') {
      if (answer !== '') {
        currentInput += answer;
        display.value = currentInput;
      }
        return; 
    }

 
    if (value === 'sin') {
      try {
        const num = safeEval(currentInput); 
        currentInput = Math.sin(num);
        display.value = currentInput;
      } catch {
        display.value = 'Error';
        currentInput = '';
      }
      return;
    }

    if (value === 'cos') {
      try {
        const num = safeEval(currentInput); 
        currentInput = Math.cos(num);
        display.value = currentInput;
      } catch {
        display.value = 'Error';
        currentInput = '';
      }
      return;
    }

    if (value === 'tan') {
      try {
        const num = safeEval(currentInput);
        currentInput = Math.tan(num);
        display.value = currentInput;
      } catch {
        display.value = 'Error';
        currentInput = '';
      }
      return;
    }

    if (value === '√') {
      try {
        currentInput = Math.sqrt(safeEval(currentInput));
        display.value = currentInput;
      } catch {
        display.value = 'Error';
        currentInput = '';
      }
      return;
    }

    if (value === '%') {
      try {
        const tokens = currentInput.split(/([+\-*/])/);
        const lastNumberStr = tokens.pop();
        const operatorBeforeLast = tokens.pop() || '';
        const before = tokens.join('');

        if (!operatorBeforeLast) {
          const frac = parseFloat(lastNumberStr) / 100;
          currentInput = String(+frac.toPrecision(12));
          display.value = currentInput;
          return;
        }

        const leftTokens = before.split(/([+\-*/])/);
        const prevNumberStr = leftTokens.pop() || '';
        const leftBeforePrev = leftTokens.join('');

        const lastNum = parseFloat(lastNumberStr);
        const prevNum = parseFloat(prevNumberStr);

        if (isNaN(lastNum)) throw new Error('Invalid percent target');

        let replacement;

        if (operatorBeforeLast === '+' || operatorBeforeLast === '-') {
          if (isNaN(prevNum)) {
            replacement = lastNum / 100;
          } else {
            replacement = (prevNum * lastNum) / 100;
          }
        } else if (operatorBeforeLast === '*' || operatorBeforeLast === '/') {
          replacement = lastNum / 100;
        } else {
          replacement = lastNum / 100;
        }

        replacement = +replacement.toPrecision(12);
        currentInput = before + operatorBeforeLast + replacement;
        display.value = currentInput;
      } catch {
        display.value = 'Error';
        currentInput = '';
      }
      return;
    }

    currentInput += value;
    display.value = currentInput; 
    
  });
});
