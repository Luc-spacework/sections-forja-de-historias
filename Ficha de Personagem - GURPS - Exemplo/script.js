// A CHAVE mestra para onde todos os dados serão salvos
const STORAGE_KEY = 'gurpsCharacterSheetData';

// Função para SALVAR todos os dados da ficha no localStorage
function saveSheet() {
    // 1. Encontra todos os elementos com a classe 'editavel' e o textarea
    const elementsToSave = document.querySelectorAll('.editavel, textarea');
    
    // 2. Cria um objeto vazio para armazenar os dados
    const sheetData = {};

    // 3. Itera sobre cada elemento para salvar seu conteúdo
    elementsToSave.forEach(element => {
        // Usa o atributo 'data-key' como a chave, ou o 'id' se 'data-key' não existir.
        const key = element.getAttribute('data-key') || element.id;
        
        // Se for um 'textarea', usa o valor (value). Se for um 'span/div editavel', usa o texto interno (innerHTML).
        const value = (element.tagName === 'TEXTAREA') ? element.value : element.innerHTML;
        
        if (key) {
            sheetData[key] = value;
        }
    });

    // 4. Salva o objeto como uma string JSON no localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sheetData));
    console.log('Ficha salva localmente!');
}

// Função para CARREGAR os dados salvos do localStorage
function loadSheet() {
    // 1. Pega a string de dados do localStorage
    const savedData = localStorage.getItem(STORAGE_KEY);
    
    if (savedData) {
        // 2. Converte a string JSON de volta para um objeto
        const sheetData = JSON.parse(savedData);
        
        // 3. Itera sobre as chaves salvas e preenche os elementos
        for (const key in sheetData) {
            const element = document.querySelector(`[data-key="${key}"], #${key}`);
            
            if (element) {
                const value = sheetData[key];
                
                // Preenche o elemento
                if (element.tagName === 'TEXTAREA') {
                    element.value = value;
                } else {
                    element.innerHTML = value;
                }
            }
        }
        console.log('Ficha carregada do localStorage!');
    } else {
        console.log('Nenhum dado salvo encontrado. Usando valores padrão.');
    }
}

// 4. Adiciona 'ouvintes de eventos' para salvar automaticamente
document.addEventListener('DOMContentLoaded', () => {
    // Carrega os dados assim que a página é aberta
    loadSheet();

    const elementsToSave = document.querySelectorAll('.editavel, textarea');

    elementsToSave.forEach(element => {
        // Salva quando o elemento perde o foco (o usuário termina de editar o campo)
        element.addEventListener('blur', saveSheet);
        
        // OPCIONAL: Salva em tempo real enquanto a pessoa digita (mais pesado, mas mais seguro)
        // element.addEventListener('input', saveSheet); 
    });
});