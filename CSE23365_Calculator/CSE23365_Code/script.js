// Scientific Calculator with String Operations
class ScientificCalculator {
    constructor() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.lastAnswer = 0;
        this.waitingForSecondOperand = false;

        this.init();
    }

    init() {
        // Mode switching
        document.getElementById('sciMode').addEventListener('click', () => this.switchMode('scientific'));
        document.getElementById('strMode').addEventListener('click', () => this.switchMode('string'));

        
        document.querySelectorAll('#scientificCalc .btn').forEach(button => {
            button.addEventListener('click', () => this.handleButtonClick(button));
        });

        // String operation buttons
        document.querySelectorAll('.string-btn').forEach(button => {
            button.addEventListener('click', () => this.handleStringOperation(button.dataset.action));
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        this.updateDisplay();
    }

    switchMode(mode) {
        const sciCalc = document.getElementById('scientificCalc');
        const strOps = document.getElementById('stringOps');
        const sciBtn = document.getElementById('sciMode');
        const strBtn = document.getElementById('strMode');

        if (mode === 'scientific') {
            sciCalc.classList.remove('hidden');
            strOps.classList.add('hidden');
            sciBtn.classList.add('active');
            strBtn.classList.remove('active');
        } else {
            sciCalc.classList.add('hidden');
            strOps.classList.remove('hidden');
            sciBtn.classList.remove('active');
            strBtn.classList.add('active');
        }
    }

    handleButtonClick(button) {
        if (button.dataset.value !== undefined) {
            this.inputNumber(button.dataset.value);
        } else if (button.dataset.action) {
            this.handleAction(button.dataset.action);
        }
        this.updateDisplay();
    }

    inputNumber(number) {
        if (this.waitingForSecondOperand) {
            this.currentOperand = number;
            this.waitingForSecondOperand = false;
        } else {
            if (number === '.' && this.currentOperand.includes('.')) return;
            if (this.currentOperand === '0' && number !== '.') {
                this.currentOperand = number;
            } else {
                this.currentOperand += number;
            }
        }
    }

    handleAction(action) {
        const num = parseFloat(this.currentOperand);

        switch (action) {
            // Clear operations
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.delete();
                break;

            // Basic operators
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
            case 'power':
                this.setOperation(action);
                break;

            case 'equals':
                this.calculate();
                break;

            // Scientific functions
            case 'sin':
                this.currentOperand = String(Math.sin(this.toRadians(num)));
                break;
            case 'cos':
                this.currentOperand = String(Math.cos(this.toRadians(num)));
                break;
            case 'tan':
                this.currentOperand = String(Math.tan(this.toRadians(num)));
                break;
            case 'log':
                this.currentOperand = String(Math.log10(num));
                break;
            case 'ln':
                this.currentOperand = String(Math.log(num));
                break;
            case 'sqrt':
                this.currentOperand = String(Math.sqrt(num));
                break;
            case 'square':
                this.currentOperand = String(Math.pow(num, 2));
                break;
            case 'cube':
                this.currentOperand = String(Math.pow(num, 3));
                break;
            case 'factorial':
                this.currentOperand = String(this.factorial(num));
                break;
            case 'abs':
                this.currentOperand = String(Math.abs(num));
                break;
            case 'exp':
                this.currentOperand = String(Math.exp(num));
                break;
            case 'inverse':
                this.currentOperand = String(1 / num);
                break;
            case 'negate':
                this.currentOperand = String(-num);
                break;
            case 'percent':
                this.currentOperand = String(num / 100);
                break;

            // Constants
            case 'pi':
                this.currentOperand = String(Math.PI);
                break;
            case 'e':
                this.currentOperand = String(Math.E);
                break;

            // Parentheses
            case 'openParen':
                if (this.currentOperand === '0') {
                    this.currentOperand = '(';
                } else {
                    this.currentOperand += '(';
                }
                break;
            case 'closeParen':
                this.currentOperand += ')';
                break;

            // Answer recall
            case 'ans':
                this.currentOperand = String(this.lastAnswer);
                break;
        }
    }

    setOperation(op) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.calculate();
        }

        this.operation = op;
        this.previousOperand = this.currentOperand;
        this.waitingForSecondOperand = true;
    }

    calculate() {
        let result;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case 'add':
                result = prev + current;
                break;
            case 'subtract':
                result = prev - current;
                break;
            case 'multiply':
                result = prev * current;
                break;
            case 'divide':
                result = prev / current;
                break;
            case 'power':
                result = Math.pow(prev, current);
                break;
            default:
                return;
        }

        this.lastAnswer = result;
        this.currentOperand = String(result);
        this.operation = undefined;
        this.previousOperand = '';
        this.waitingForSecondOperand = false;
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    delete() {
        if (this.currentOperand.length === 1 || this.currentOperand === '0') {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    factorial(n) {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    formatNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        document.getElementById('currentOperand').textContent = this.currentOperand;
        
        if (this.operation != null) {
            const opSymbol = this.getOperationSymbol(this.operation);
            document.getElementById('previousOperand').textContent = 
                `${this.previousOperand} ${opSymbol}`;
        } else {
            document.getElementById('previousOperand').textContent = this.previousOperand;
        }
    }

    getOperationSymbol(op) {
        const symbols = {
            'add': '+',
            'subtract': '−',
            'multiply': '×',
            'divide': '÷',
            'power': '^'
        };
        return symbols[op] || op;
    }

    handleKeyboard(e) {
        if (e.key >= '0' && e.key <= '9') {
            this.inputNumber(e.key);
        } else if (e.key === '.') {
            this.inputNumber('.');
        } else if (e.key === '+') {
            this.handleAction('add');
        } else if (e.key === '-') {
            this.handleAction('subtract');
        } else if (e.key === '*') {
            this.handleAction('multiply');
        } else if (e.key === '/') {
            e.preventDefault();
            this.handleAction('divide');
        } else if (e.key === 'Enter' || e.key === '=') {
            this.handleAction('equals');
        } else if (e.key === 'Escape') {
            this.handleAction('clear');
        } else if (e.key === 'Backspace') {
            this.handleAction('delete');
        }
        this.updateDisplay();
    }

    // String Operations
    handleStringOperation(action) {
        const input = document.getElementById('stringInput').value;
        const resultElement = document.getElementById('stringResult');
        let result = '';

        switch (action) {
            case 'uppercase':
                result = input.toUpperCase();
                break;
            case 'lowercase':
                result = input.toLowerCase();
                break;
            case 'capitalize':
                result = input.split(' ')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                    .join(' ');
                break;
            case 'reverse':
                result = input.split('').reverse().join('');
                break;
            case 'trim':
                result = input.trim();
                break;
            case 'removeSpaces':
                result = input.replace(/\s+/g, '');
                break;
            case 'length':
                result = `Length: ${input.length}`;
                break;
            case 'wordCount':
                const words = input.trim().split(/\s+/).filter(word => word.length > 0);
                result = `Word Count: ${words.length}`;
                break;
            case 'charCount':
                const chars = input.replace(/\s/g, '').length;
                result = `Character Count (no spaces): ${chars}`;
                break;
            case 'vowelCount':
                const vowels = (input.match(/[aeiouAEIOU]/g) || []).length;
                result = `Vowel Count: ${vowels}`;
                break;
            case 'consonantCount':
                const consonants = (input.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g) || []).length;
                result = `Consonant Count: ${consonants}`;
                break;
            case 'palindrome':
                const cleaned = input.toLowerCase().replace(/[^a-z0-9]/g, '');
                const reversed = cleaned.split('').reverse().join('');
                result = cleaned === reversed ? 'Yes, it is a palindrome!' : 'No, not a palindrome.';
                break;
            case 'camelCase':
                result = input.toLowerCase()
                    .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
                break;
            case 'snakeCase':
                result = input.toLowerCase()
                    .replace(/\s+/g, '_')
                    .replace(/[^a-z0-9_]/g, '');
                break;
            case 'slug':
                result = input.toLowerCase()
                    .replace(/[^a-z0-9\s-]/g, '')
                    .replace(/\s+/g, '-')
                    .replace(/-+/g, '-')
                    .trim();
                break;
            case 'clearStr':
                document.getElementById('stringInput').value = '';
                result = '';
                break;
        }

        resultElement.textContent = result;
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ScientificCalculator();
});
