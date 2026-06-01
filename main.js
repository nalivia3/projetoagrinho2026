// Aguarda todo o documento HTML carregar antes de rodar os scripts
document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. FUNCIONALIDADE: MENU HAMBÚRGUER (MOBILE)
    // ==========================================
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            // Alterna a classe 'active' para abrir e fechar o menu no celular
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("open");
        });

        // Fecha o menu automaticamente quando um link for clicado
        const navLinks = document.querySelectorAll(".nav-menu a");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
            });
        });
    }

    // ==========================================
    // 2. FUNCIONALIDADE: ABAS INTERATIVAS (TECNOLOGIA)
    // ==========================================
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanes = document.querySelectorAll(".tab-pane");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove a classe 'active' de todos os botões da aba
            tabButtons.forEach(btn => btn.classList.remove("active"));
            // Remove a classe 'active' de todos os blocos de conteúdo
            tabPanes.forEach(pane => pane.classList.remove("active"));

            // Adiciona a classe 'active' ao botão clicado
            button.classList.add("active");
            
            // Pega o ID do conteúdo correspondente a partir do atributo data-tab
            const targetTab = button.getAttribute("data-tab");
            const targetPane = document.getElementById(targetTab);
            
            if (targetPane) {
                targetPane.classList.add("active");
            }
        });
    });

    // ==========================================
    // 3. FUNCIONALIDADE: QUIZ INTERATIVO
    // ==========================================
    const btnSubmitQuiz = document.getElementById("btn-submit-quiz");
    const quizResult = document.getElementById("quiz-result");

    if (btnSubmitQuiz && quizResult) {
        btnSubmitQuiz.addEventListener("click", () => {
            let score = 0;
            let totalQuestions = 2;

            // Pega os inputs de rádio selecionados pelo usuário
            const q1Answer = document.querySelector('input[name="q1"]:checked');
            const q2Answer = document.querySelector('input[name="q2"]:checked');

            // Verifica se o usuário respondeu todas as perguntas
            if (!q1Answer || !q2Answer) {
                quizResult.classList.remove("hidden");
                quizResult.style.backgroundColor = "#ffcdd2"; // Fundo vermelho para alerta
                quizResult.style.color = "#c62828";
                quizResult.textContent = "Por favor, responda a todas as perguntas antes de enviar!";
                return;
            }

            // Calcula os pontos baseado nos valores atribuídos no HTML (1 = Correto, 0 = Incorreto)
            score += parseInt(q1Answer.value);
            score += parseInt(q2Answer.value);

            // Exibe a pontuação final de forma personalizada
            quizResult.classList.remove("hidden");
            if (score === totalQuestions) {
                quizResult.style.backgroundColor = "#c8e6c9"; // Fundo verde para sucesso completo
                quizResult.style.color = "#2e7d32";
                quizResult.textContent = `Incrível! Você acertou tudo (${score}/${totalQuestions}). Você é um mestre da AgroSustentabilidade! 🌱`;
            } else {
                quizResult.style.backgroundColor = "#fff9c4"; // Fundo amarelo para desempenho parcial
                quizResult.style.color = "#f57f17";
                quizResult.textContent = `Bom trabalho! Você acertou ${score} de ${totalQuestions}. Reveja o conteúdo acima para aprender ainda mais! 🚀`;
            }
        });
    }
});