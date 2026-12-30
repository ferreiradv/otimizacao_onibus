// Desenha na tela os resultados calculados em main.js
const el = id => document.getElementById(id);
const NOMES_DIA = { dia_util: 'Dia útil', sabado: 'Sábado', domingo: 'Domingo' };

function textoEspera(min) {
    if (min < 60) return `${min} min`;
    const h = Math.floor(min / 60);
    const m = String(min % 60).padStart(2, '0');
    return `${h} h ${m}`;
}

// "às 14:20", "amanhã às 05:00" ou "segunda-feira às 05:00"
function textoQuando(onibus, agora) {
    const data = onibus.dataPartida;
    const amanha = new Date(agora);
    amanha.setDate(amanha.getDate() + 1);

    let dia = '';
    if (data.toDateString() === amanha.toDateString()) {
        dia = 'amanhã ';
    } else if (data.toDateString() !== agora.toDateString()) {
        dia = data.toLocaleDateString('pt-BR', { weekday: 'long' }) + ' ';
    }
    return `${dia}às ${onibus.horario}`;
}

function desenhar(linhas) {
    const agora = new Date();
    const [primeiro, ...demais] = obterProximosOnibus(linhas, agora);

    el('relogio').textContent = obterAgora().horarioFormatado;
    el('tipo-dia').textContent = NOMES_DIA[obterTipoDia(agora)];

    el('aviso').hidden = Boolean(primeiro);
    el('destaque').hidden = !primeiro;
    el('outros').hidden = demais.length === 0;

    if (!primeiro) {
        el('aviso').textContent = 'Nenhum horário cadastrado.';
        return;
    }

    el('destaque').innerHTML = `
        <p>Linha</p>
        <strong class="numero">${primeiro.numero}</strong>
        <p class="espera">em <b>${textoEspera(primeiro.minutosAtePartida)}</b></p>
        <p>Sai ${textoQuando(primeiro, agora)}</p>`;

    el('lista').innerHTML = demais.map(o => `
        <li>
            <span class="placa">${o.numero}</span>
            <span>${textoQuando(o, agora)}</span>
            <b>${textoEspera(o.minutosAtePartida)}</b>
        </li>`).join('');
}

async function iniciarInterface() {
    try {
        const linhas = await carregarLinhas();
        desenhar(linhas);
        setInterval(() => desenhar(linhas), 5000);
    } catch (erro) {
        console.error(erro);
        el('aviso').textContent =
            'Não foi possível carregar os horários. Abra o projeto por um servidor local e confira os arquivos JSON.';
    }
}

iniciarInterface();
