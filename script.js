/* =========================================
   1. TEMAS DE CORES
   ========================================= */
function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    const themes = {
        dark: "Tema escuro ativado.",
        light: "Tema claro ativado.",
        "yellow-black": "Tema de alto contraste ativado."
    };

    announce(themes[theme] || "Tema alterado.");
}

/* =========================================
   2. TAMANHO DA FONTE
   ========================================= */
function setFontSize(size) {
    document.documentElement.classList.remove("font-large", "font-xlarge");

    if (size === "large") {
        document.documentElement.classList.add("font-large");
    } else if (size === "xlarge") {
        document.documentElement.classList.add("font-xlarge");
    }

    const sizes = {
        normal: "Tamanho normal ativado.",
        large: "Fonte grande ativada.",
        xlarge: "Fonte muito grande ativada."
    };

    announce(sizes[size] || "Tamanho da fonte alterado.");
}

/* =========================================
   3. AVISOS PARA LEITORES DE TELA
   ========================================= */
function announce(message) {
    const announcer = document.getElementById("aria-announcer");

    if (announcer) {
        announcer.textContent = "";

        setTimeout(() => {
            announcer.textContent = message;
        }, 50);
    }
}

/* =========================================
   4. LEITOR DE VOZ
   ========================================= */
function updateSpeechStatus(message) {
    const status = document.getElementById("speech-status");

    if (status) {
        status.textContent = message;
    }

    announce(message);
}

function speakText(text) {
    if (!("speechSynthesis" in window)) {
        updateSpeechStatus("Seu navegador não suporta leitura de voz.");
        return;
    }

    if (!text || !text.trim()) {
        updateSpeechStatus("Não há texto para ler.");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = function () {
        updateSpeechStatus("Leitura em andamento.");
    };

    utterance.onend = function () {
        updateSpeechStatus("Leitura concluída.");
    };

    utterance.onerror = function (event) {
        if (event.error !== "canceled" && event.error !== "interrupted") {
            updateSpeechStatus("Não foi possível realizar a leitura.");
        }
    };

    window.speechSynthesis.speak(utterance);
}

function speakContent() {
    const article = document.querySelector("article");
    const aside = document.querySelector("aside");

    let text = "";

    if (article) {
        text += article.innerText;
    }

    if (aside) {
        text += "\n\n" + aside.innerText;
    }

    speakText(text);
}

function speakSelection() {
    const selectedText = window.getSelection().toString();

    if (!selectedText.trim()) {
        updateSpeechStatus("Selecione um texto antes de iniciar a leitura.");
        return;
    }

    speakText(selectedText);
}

function pauseSpeech() {
    if ("speechSynthesis" in window) {
        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.pause();
            updateSpeechStatus("Leitura pausada.");
        } else {
            updateSpeechStatus("Nenhuma leitura em andamento.");
        }
    }
}

function stopSpeech() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        updateSpeechStatus("Leitura interrompida.");
    }
}

/* =========================================
   5. ATALHOS DE TECLADO
   ========================================= */
document.addEventListener("keydown", function (event) {
    if (!event.altKey) return;

    const key = event.key.toLowerCase();

    if (["1", "r", "p", "s", "c"].includes(key)) {
        event.preventDefault();
    }

    switch (key) {
        case "1":
            document.getElementById("main-content").focus();
            break;

        case "r":
            speakContent();
            break;

        case "p":
            pauseSpeech();
            break;

        case "s":
            stopSpeech();
            break;

        case "c":
            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            setTheme(
                currentTheme === "yellow-black"
                    ? "dark"
                    : "yellow-black"
            );
            break;
    }
});

/* =========================================
   6. INICIALIZAÇÃO
   ========================================= */
document.documentElement.setAttribute("data-theme", "dark");
updateSpeechStatus("Pronto para iniciar.");
