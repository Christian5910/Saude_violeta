// Variáveis globais
let selectedGender = '';

// Dados para os pop-ups
const popupContent = {
    'outubro-rosa': {
        title: 'Outubro Rosa',
        content: `
            <h2 class="popup-title">Outubro Rosa</h2>
            <p class="popup-text">O Outubro Rosa é uma campanha internacional de conscientização sobre o câncer de mama, com o objetivo de alertar as mulheres sobre a importância da prevenção e do diagnóstico precoce.</p>
            
            <h3>Objetivos principais:</h3>
            <ul class="popup-list">
                <li>Divulgar informações sobre o câncer de mama</li>
                <li>Enfatizar a importância do diagnóstico precoce</li>
                <li>Promover o acesso aos serviços de diagnóstico e tratamento</li>
                <li>Reduzir a mortalidade pela doença</li>
            </ul>
            
            <h3>Dados importantes:</h3>
            <p class="popup-text">O câncer de mama é o tipo mais comum entre mulheres no mundo e no Brasil, depois do câncer de pele não melanoma. A detecção precoce aumenta significativamente as chances de cura.</p>
        `
    },
    
    'novembro-azul': {
        title: 'Novembro Azul',
        content: `
            <h2 class="popup-title">Novembro Azul</h2>
            <p class="popup-text">O Novembro Azul é uma campanha mundial de conscientização sobre o câncer de próstata, com foco na prevenção e no diagnóstico precoce da doença.</p>
            
            <h3>Objetivos principais:</h3>
            <ul class="popup-list">
                <li>Conscientizar os homens sobre a importância dos exames preventivos</li>
                <li>Quebrar o preconceito em relação ao exame de toque retal</li>
                <li>Promover a saúde masculina de forma integral</li>
                <li>Reduzir a mortalidade pelo câncer de próstata</li>
            </ul>
            
            <h3>Dados importantes:</h3>
            <p class="popup-text">O câncer de próstata é o segundo tipo mais comum entre homens no Brasil. A partir dos 50 anos, todos os homens devem procurar um urologista para realizar exames periódicos.</p>
        `
    },
    
    'prevencao-rapida': {
        title: 'Dicas de Prevenção',
        content: `
            <h2 class="popup-title">Principais Medidas de Prevenção</h2>
            
            <h3>Para mulheres (câncer de mama):</h3>
            <ul class="popup-list">
                <li>Amamentar reduz o risco de câncer de mama</li>
                <li>Praticar atividade física regularmente</li>
                <li>Manter o peso corporal adequado</li>
                <li>Evitar o consumo de bebidas alcoólicas</li>
                <li>Evitar uso de hormônios sintéticos em altas doses</li>
            </ul>
            
            <h3>Para homens (câncer de próstata):</h3>
            <ul class="popup-list">
                <li>Manter uma alimentação rica em frutas e vegetais</li>
                <li>Reduzir o consumo de gordura animal</li>
                <li>Manter o peso adequado</li>
                <li>Praticar atividade física regular</li>
                <li>Fazer exames periódicos a partir dos 50 anos (45 se houver histórico familiar)</li>
            </ul>
        `
    },
    
    'sinais-alerta': {
        title: 'Sinais de Alerta',
        content: `
            <h2 class="popup-title">Sinais que Merecem Atenção</h2>
            
            <h3>Câncer de Mama:</h3>
            <ul class="popup-list">
                <li>Nódulo (caroço) fixo e indolor na mama ou axila</li>
                <li>Alterações no bico do peito (mamilo)</li>
                <li>Pele da mama avermelhada ou com aspecto de casca de laranja</li>
                <li>Alterações no formato ou tamanho da mama</li>
                <li>Saída de líquido anormal das mamas</li>
            </ul>
            
            <h3>Câncer de Próstata:</h3>
            <ul class="popup-list">
                <li>Dificuldade para urinar</li>
                <li>Diminuição do jato de urina</li>
                <li>Necessidade de urinar mais vezes durante o dia ou à noite</li>
                <li>Sangue na urina</li>
                <li>Dor óssea na região das costas</li>
            </ul>
            
            <p class="popup-text"><strong>Importante:</strong> A presença de um ou mais desses sinais não significa que você tem câncer, mas é motivo para procurar um médico para avaliação.</p>
        `
    },
    
    'procure-medico': {
        title: 'Quando Procurar um Médico',
        content: `
            <h2 class="popup-title">Quando e Por Que Buscar Ajuda Médica</h2>
            
            <h3>Para mulheres:</h3>
            <p class="popup-text">Todas as mulheres, a partir dos 40 anos, devem realizar consultas anuais com um ginecologista ou mastologista. Além disso, procure um médico imediatamente se notar qualquer alteração nas mamas.</p>
            
            <h3>Para homens:</h3>
            <p class="popup-text">Homens a partir dos 50 anos devem realizar consultas anuais com um urologista. Se houver histórico de câncer de próstata na família, as consultas devem começar aos 45 anos.</p>
            
            <h3>Exames recomendados:</h3>
            <ul class="popup-list">
                <li><strong>Mamografia:</strong> Principal exame para detectar o câncer de mama precocemente. Recomendado anualmente para mulheres a partir dos 40 anos.</li>
                <li><strong>PSA e toque retal:</strong> Exames para diagnóstico do câncer de próstata. A decisão sobre quando começar e com que frequência fazer deve ser discutida com o urologista.</li>
                <li><strong>Ultrassom:</strong> Pode ser utilizado como exame complementar em ambos os casos.</li>
            </ul>
        `
    },
    
    'tecnologia-saude': {
        title: 'Tecnologia e Saúde',
        content: `
            <h2 class="popup-title">Como a Tecnologia Ajuda na Prevenção</h2>
            
            <h3>Aplicativos úteis:</h3>
            <ul class="popup-list">
                <li><strong>App do SUS:</strong> Permite agendar consultas e exames</li>
                <li><strong>MediSafe:</strong> Lembretes para tomar medicamentos</li>
                <li><strong>MyFitnessPal:</strong> Controle de alimentação e exercícios</li>
                <li><strong>Saúde da Mulher:</strong> Aplicativo do Ministério da Saúde com informações específicas</li>
            </ul>
            
            <h3>Inovações tecnológicas:</h3>
            <ul class="popup-list">
                <li><strong>Inteligência Artificial:</strong> Sistemas de IA que ajudam a identificar lesões suspeitas em mamografias e outros exames de imagem</li>
                <li><strong>Telemedicina:</strong> Consultas remotas que aumentam o acesso a especialistas</li>
                <li><strong>Prontuários eletrônicos:</strong> Compartilhamento seguro de informações entre profissionais de saúde</li>
                <li><strong>Dispositivos wearables:</strong> Relógios e pulseiras que monitoram sinais vitais e atividades físicas</li>
            </ul>
        `
    },
    
    'autoexame-mamas': {
        title: 'Autoexame das Mamas - Passo a Passo',
        content: `
            <h2 class="popup-title">Como Fazer o Autoexame das Mamas</h2>
            <p class="popup-text">O autoexame deve ser feito uma vez por mês, preferencialmente no 7º a 10º dia após o início da menstruação. Para mulheres que não menstruam, escolher um dia fixo todo mês.</p>
            
            <h3>Passo a passo:</h3>
            <ol class="popup-list">
                <li><strong>Em frente ao espelho:</strong> Observe os dois seios com os braços caídos. Depois, levante os braços e observe. Por fim, coloque as mãos na cintura e faça pressão para observar se há alterações.</li>
                <li><strong>No banho:</strong> Com a pele molhada e ensaboada, eleve o braço direito e use a mão esquerda para examinar a mama direita. Faça movimentos circulares suaves por toda a mama e axila. Repita do lado oposto.</li>
                <li><strong>Deitada:</strong> Coloque uma toalha dobrada sob o ombro direito e a mão direita sob a cabeça. Com a mão esquerda, apalpe a mama direita. Repita do lado oposto.</li>
            </ol>
            
            <h3>O que procurar:</h3>
            <ul class="popup-list">
                <li>Nódulos (caroços) fixos ou endurecidos</li>
                <li>Alterações na pele das mamas</li>
                <li>Alterações no mamilo</li>
                <li>Saída de líquido dos mamilos</li>
                <li>Nódulos nas axilas</li>
            </ul>
            
            <p class="popup-text"><strong>Lembre-se:</strong> O autoexame não substitui a consulta médica e os exames de rotina. Se encontrar qualquer alteração, procure um médico.</p>
        `
    },
    
    'sinais-prostata': {
        title: 'Sinais do Câncer de Próstata',
        content: `
            <h2 class="popup-title">Sinais e Sintomas do Câncer de Próstata</h2>
            
            <p class="popup-text">Na fase inicial, o câncer de próstata pode não apresentar sintomas. Quando aparecem, os mais comuns são:</p>
            
            <ul class="popup-list">
                <li>Dificuldade para urinar</li>
                <li>Demora em começar e terminar de urinar</li>
                <li>Sangue na urina ou no sêmen</li>
                <li>Diminuição do jato de urina</li>
                <li>Necessidade de urinar mais vezes durante o dia ou à noite</li>
                <li>Dor óssea, principalmente na região das costas</li>
                <li>Insuficiência renal</li>
                <li>Dor ao urinar</li>
            </ul>
            
            <h3>Fatores de risco:</h3>
            <ul class="popup-list">
                <li>Idade (risco aumenta após os 50 anos)</li>
                <li>Histórico familiar de câncer de próstata</li>
                <li>Obesidade</li>
                <li>Alimentação rica em gordura animal e pobre em vegetais</li>
            </ul>
            
            <p class="popup-text"><strong>Importante:</strong> Muitos desses sintomas podem ser causados por outras condições, como hiperplasia prostática benigna. Somente um médico pode fazer o diagnóstico correto.</p>
        `
    },
    
    'apps-recomendados': {
        title: 'Aplicativos Recomendados',
        content: `
            <h2 class="popup-title">Apps que Ajudam na Prevenção</h2>
            
            <h3>Para monitoramento de saúde:</h3>
            <ul class="popup-list">
                <li><strong>Minha Saúde:</strong> Aplicativo do Ministério da Saúde com informações, cartão de vacinação e lembretes</li>
                <li><strong>MySUS:</strong> Agenda consultas, exames e acessa resultados</li>
                <li><strong>Saúde da Mulher:</strong> Informações específicas sobre saúde feminina</li>
                <li><strong>MediSafe:</strong> Lembretes para tomar medicamentos na hora certa</li>
            </ul>
            
            <h3>Para hábitos saudáveis:</h3>
            <ul class="popup-list">
                <li><strong>MyFitnessPal:</strong> Controle de alimentação e exercícios</li>
                <li><strong>Nike Training Club:</strong> Treinos gratuitos para fazer em casa</li>
                <li><strong>Headspace:</strong> Meditação e controle do estresse</li>
                <li><strong>Sleep Cycle:</strong> Monitoramento do sono</li>
            </ul>
            
            <h3>Para lembrar de exames:</h3>
            <p class="popup-text">Você pode usar o calendário do seu celular para criar lembretes anuais para:</p>
            <ul class="popup-list">
                <li>Consulta com ginecologista/mastologista (mulheres)</li>
                <li>Consulta com urologista (homens)</li>
                <li>Mamografia (a partir dos 40 anos)</li>
                <li>Exames de sangue de rotina</li>
            </ul>
        `
    },
    
    'exames-frequencia': {
        title: 'Frequência dos Exames',
        content: `
            <h2 class="popup-title">Com Que Frequência Fazer Exames</h2>
            
            <h3>Para mulheres:</h3>
            <ul class="popup-list">
                <li><strong>Autoexame das mamas:</strong> Mensalmente, após o período menstrual</li>
                <li><strong>Consulta com ginecologista:</strong> Anualmente</li>
                <li><strong>Mamografia:</strong> Anualmente a partir dos 40 anos (ou antes se houver indicação médica)</li>
                <li><strong>Ultrassom das mamas:</strong> Conforme orientação médica, geralmente como complemento à mamografia</li>
            </ul>
            
            <h3>Para homens:</h3>
            <ul class="popup-list">
                <li><strong>Consulta com urologista:</strong> Anualmente a partir dos 50 anos (45 se houver histórico familiar)</li>
                <li><strong>Exame de PSA (exame de sangue):</strong> Conforme orientação médica, geralmente anualmente</li>
                <li><strong>Toque retal:</strong> Conforme orientação médica, geralmente anualmente a partir dos 50 anos</li>
            </ul>
            
            <h3>Exames gerais (ambos os sexos):</h3>
            <ul class="popup-list">
                <li><strong>Check-up anual:</strong> Exames de sangue, urina e avaliação clínica geral</li>
                <li><strong>Controle de peso e pressão arterial:</strong> Pelo menos a cada 6 meses</li>
                <li><strong>Avaliação dermatológica:</strong> Anualmente para prevenção do câncer de pele</li>
            </ul>
        `
    }
};

// Função para selecionar o gênero
function selectGender(gender) {
    selectedGender = gender;
    
    // Esconde a tela de gênero e mostra a principal
    document.getElementById('gender-screen').classList.remove('active');
    document.getElementById('main-screen').classList.add('active');
    
    // Atualiza o display da escolha
    let displayText = '';
    switch(gender) {
        case 'feminino':
            displayText = 'Conteúdo personalizado: Saúde feminina | Outubro Rosa';
            break;
        case 'masculino':
            displayText = 'Conteúdo personalizado: Saúde masculina | Novembro Azul';
            break;
        case 'ambos':
            displayText = 'Conteúdo completo: Outubro Rosa e Novembro Azul';
            break;
    }
    document.getElementById('user-choice-display').textContent = displayText;
    
    // Mostra a seção inicial
    showSection('home');
    
    // Atualiza o ano atual no footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
}

// Função para alterar o gênero (voltar para tela inicial)
function changeGender() {
    document.getElementById('main-screen').classList.remove('active');
    document.getElementById('gender-screen').classList.add('active');
}

// Função para mostrar seções
function showSection(sectionId) {
    // Esconde todas as seções
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostra a seção selecionada
    document.getElementById(sectionId).classList.add('active');
    
    // Scroll para o topo da seção
    window.scrollTo(0, 0);
}

// Função para abrir pop-ups
function openPopup(popupId) {
    const popup = document.getElementById('popup-overlay');
    const popupBody = document.getElementById('popup-body');
    
    // Verifica se o popup existe
    if (popupContent[popupId]) {
        popupBody.innerHTML = popupContent[popupId].content;
        popup.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Impede scroll do body
    } else {
        console.error('Popup não encontrado:', popupId);
    }
}

// Função para fechar pop-ups
function closePopup() {
    document.getElementById('popup-overlay').style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaura scroll do body
}

// Fechar pop-up com a tecla ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closePopup();
    }
});

// Adicionar membros da equipe (você vai personalizar)
function addTeamMember(name, role) {
    const teamList = document.getElementById('team-members');
    const li = document.createElement('li');
    li.textContent = `${name} (${role})`;
    teamList.appendChild(li);
}

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    // Adicione aqui os nomes da sua equipe
    addTeamMember('Seu Nome', 'Front-end Developer');
    addTeamMember('Colega 1', 'Content Researcher');
    addTeamMember('Colega 2', 'Designer');
    addTeamMember('Colega 3', 'QA Tester');
    // Adicione mais conforme necessário
    
    // Exemplo: Se quiser que um gênero seja selecionado automaticamente (para testes)
    // selectGender('ambos'); // Descomente esta linha para testes
});