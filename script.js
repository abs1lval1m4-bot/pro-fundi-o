// Variável global
let temperatura = 0;

const LIMITE = 1200;

const visor = document.getElementById("temp");
const barra = document.getElementById("barra");

const btnAquecer = document.getElementById("btnAquecer");
const btnReset = document.getElementById("btnReset");

btnAquecer.addEventListener("click", () => {

    if (temperatura < LIMITE) {

        temperatura += 200;

        visor.textContent = temperatura;

        let porcentagem = (temperatura / LIMITE) * 100;

        barra.style.width = porcentagem + "%";

        // VERDE até 800
        if (temperatura <= 800) {

            barra.style.background = "#2ee67b";

        }
        // AMARELO de 801 até 1199
        else if (temperatura < 1200) {

            barra.style.background = "#ffd43b";

        }
        // VERMELHO em 1200
        else {

            barra.style.background = "#ff3b30";

            btnAquecer.disabled = true;

            btnAquecer.textContent =
                "LIMITE DE SEGURANÇA ATINGIDO";
        }
    }
});

btnReset.addEventListener("click", () => {

    temperatura = 0;

    visor.textContent = "0";

    barra.style.width = "0%";

    barra.style.background = "#2ee67b";

    btnAquecer.disabled = false;

    btnAquecer.textContent =
        "AQUECER (+200°C)";
});