function fazerLogin() {
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;

  if (usuario === 'admin' && senha === '1234') {
    window.location.href = 'menu.html';
  } else {
    alert('Usuário ou senha incorretos!');
  }
}
function abrirTurma(nomeTurma) {
  window.location.href = `${nomeTurma}.html`;
}

let corSelecionada = null;

// Senha ao abrir a página
window.onload = function () {
  const senha = prompt("Digite a senha para editar:");
  const botoes = document.querySelectorAll('.painel-botoes button');

  if (senha === "1234") {
    botoes.forEach(btn => btn.disabled = false);
  } else {
    botoes.forEach(btn => btn.disabled = true);
    document.getElementById("mensagem").innerText = "Modo visualização";
    corSelecionada = null;
  }
};

// Escolher cor
document.querySelectorAll(".painel-botoes button").forEach(button => {
  button.addEventListener("click", () => {
    corSelecionada = button.getAttribute("data-cor");
  });
});

// Aplicar cor nas células (somente tbody)
document.querySelectorAll("#tabelaHorarios tbody td").forEach(cell => {
  cell.addEventListener("click", () => {
    if (!corSelecionada) return;

    if (corSelecionada === "vermelho") {
      cell.style.backgroundColor = "#ff6b6b";
      cell.style.color = "white";

    } else if (corSelecionada === "amarelo") {
      cell.style.backgroundColor = "#ffe66d";
      cell.style.color = "black";

    } else if (corSelecionada === "nenhum") {
      cell.style.backgroundColor = "";
      cell.style.color = "";
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
    const celulas = document.querySelectorAll(".editavel");

    // Carregar valores salvos
    celulas.forEach((celula, index) => {
        const valorSalvo = localStorage.getItem("celula_" + index);
        if (valorSalvo !== null) {
            celula.textContent = valorSalvo;
        }

        // Ao clicar, transforma em input
        celula.addEventListener("click", () => {
            const valorOriginal = celula.textContent;
            const input = document.createElement("input");

            input.type = "text";
            input.value = valorOriginal;
            input.style.width = "100%";

            celula.textContent = "";
            celula.appendChild(input);
            input.focus();

            // Quando sair do input
            input.addEventListener("blur", () => {
                celula.textContent = input.value;
                localStorage.setItem("celula_" + index, input.value);
            });
        });
    });
});

// === Botão Gerar PDF ===
document.addEventListener("DOMContentLoaded", () => {
  const botaoPDF = document.getElementById("btnPDF");
  if (!botaoPDF) return;

  botaoPDF.addEventListener("click", () => {
    const tabela = document.getElementById("tabelaHorarios");

    const opcoes = {
      margin: 0.5,
      filename: "Horario-EETEPA.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "landscape" }
    };

    // Criar legenda temporária
    const legenda = document.createElement("div");
    legenda.innerHTML = `
        <div style="margin-top:20px; font-size:18px;">
            <p>
              <span style="display:inline-block;width:18px;height:18px;background:#ff6b6b;border-radius:4px;margin-right:6px;"></span>
              Não veio
            </p>

            <p>
              <span style="display:inline-block;width:18px;height:18px;background:#ffe66d;border-radius:4px;margin-right:6px;"></span>
              Esperando conclusão
            </p>
        </div>
    `;

    // Criar container que vai pro PDF
    const container = document.createElement("div");
    container.appendChild(tabela.cloneNode(true)); 
    container.appendChild(legenda);

    html2pdf().set(opcoes).from(container).save();
});
});