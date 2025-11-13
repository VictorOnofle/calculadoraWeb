const display = document.getElementById("display");

// Função para adicionar valores ao display
function operar(input) {
    display.value += input;
}

// Função para limpar completamente o display
function limpaTela() {
    display.value = "";
}

// Função para apagar o último caractere (backspace)
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Função para executar funções matemáticas especiais
function funcao(tipo) {
    try {
        const valorAtual = parseFloat(display.value);
        
        // Verifica se há um valor válido no display
        if (display.value === "" && tipo !== 'pi') {
            display.value = "Erro";
            setTimeout(() => display.value = "", 1500);
            return;
        }

        switch(tipo) {
            case 'sin':
                // Calcula o seno (converte graus para radianos)
                display.value = Math.sin(toRadians(valorAtual));
                break;
            
            case 'cos':
                // Calcula o cosseno (converte graus para radianos)
                display.value = Math.cos(toRadians(valorAtual));
                break;
            
            case 'tan':
                // Calcula a tangente (converte graus para radianos)
                display.value = Math.tan(toRadians(valorAtual));
                break;
            
            case 'sqrt':
                // Calcula a raiz quadrada
                if (valorAtual < 0) {
                    display.value = "Erro";
                    setTimeout(() => display.value = "", 1500);
                } else {
                    display.value = Math.sqrt(valorAtual);
                }
                break;
            
            case 'pow2':
                // Eleva ao quadrado (x²)
                display.value = Math.pow(valorAtual, 2);
                break;
            
            case 'pow3':
                // Eleva ao cubo (x³)
                display.value = Math.pow(valorAtual, 3);
                break;
            
            case 'pi':
                // Adiciona o valor de PI
                display.value += Math.PI.toFixed(6);
                break;
            
            default:
                display.value = "Erro";
                setTimeout(() => display.value = "", 1500);
        }
        
        // Formata o resultado para evitar números muito longos
        if (tipo !== 'pi' && !isNaN(display.value)) {
            const resultado = parseFloat(display.value);
            display.value = Number.isInteger(resultado) ? resultado : resultado.toFixed(8);
            // Remove zeros desnecessários no final
            display.value = parseFloat(display.value).toString();
        }
        
    } catch(error) {
        display.value = "Erro";
        setTimeout(() => display.value = "", 1500);
    }
}

// Função para calcular expressões usando eval()
function calcular() {
    try {
        if (display.value === "") {
            return;
        }
        
        // Avalia a expressão matemática
        const resultado = eval(display.value);
        
        // Verifica se o resultado é válido
        if (!isFinite(resultado)) {
            display.value = "Erro";
            setTimeout(() => display.value = "", 1500);
            return;
        }
        
        // Formata o resultado
        display.value = Number.isInteger(resultado) ? resultado : resultado.toFixed(8);
        // Remove zeros desnecessários no final
        display.value = parseFloat(display.value).toString();
        
    } catch(error) {
        display.value = "Erro";
        setTimeout(() => display.value = "", 1500);
    }
}

// Função auxiliar para converter graus em radianos
function toRadians(graus) {
    return graus * (Math.PI / 180);
}

// Adiciona suporte para teclado
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Números e operadores básicos
    if (/[0-9+\-*/.()]/.test(key)) {
        operar(key);
    }
    
    // Enter para calcular
    if (key === 'Enter') {
        event.preventDefault();
        calcular();
    }
    
    // Backspace
    if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    }
    
    // Escape para limpar
    if (key === 'Escape') {
        limpaTela();
    }
});
