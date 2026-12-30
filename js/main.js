
/**
 * BUS SCHEDULE TRACKER
 * Responsável pelo carregamento e processamento dos horários.
 */

// 1. Identifica o momento atual e o tipo de dia
function obterAgora() {
    const agora = new Date();
    const dia = agora.getDay();

    let tipoDia;

    if (dia === 0) {
        tipoDia = 'domingo';
    } else if (dia === 6) {
        tipoDia = 'sabado';
    } else {
        tipoDia = 'dia_util';
    }

    const horas = agora.getHours();
    const minutos = agora.getMinutes();

    return {
        data: agora,
        tipoDia,
        minutosTotais: horas * 60 + minutos,
        horarioFormatado:
            `${String(horas).padStart(2, '0')}:` +
            `${String(minutos).padStart(2, '0')}`
    };
}


// 2. Converte HH:MM em minutos totais
function converterParaMinutos(horario) {
    const [horas, minutos] = horario.split(':').map(Number);

    return horas * 60 + minutos;
}


// 3. Identifica o tipo de dia de uma data
function obterTipoDia(data) {
    const dia = data.getDay();

    if (dia === 0) return 'domingo';
    if (dia === 6) return 'sabado';

    return 'dia_util';
}


// 4. Carrega todos os arquivos JSON cadastrados
async function carregarLinhas() {
    const resposta = await fetch('./data/linhas.json');

    if (!resposta.ok) {
        throw new Error('Não foi possível carregar linhas.json');
    }

    const arquivos = await resposta.json();

    const promessas = arquivos.map(async arquivo => {
        const resposta = await fetch(
            `./data/horarios/${arquivo}`
        );

        if (!resposta.ok) {
            throw new Error(`Erro ao carregar ${arquivo}`);
        }

        const linha = await resposta.json();

        if (
            !linha.numero ||
            !linha.horarios ||
            !['dia_util', 'sabado', 'domingo'].every(
                tipo => Array.isArray(linha.horarios[tipo])
            )
        ) {
            throw new Error(`Estrutura inválida em ${arquivo}`);
        }

        return linha;
    });

    return Promise.all(promessas);
}


// 5. Encontra a próxima partida de uma linha
function obterProximaPartida(linha, agora = new Date()) {
    const minutosAgora =
        agora.getHours() * 60 +
        agora.getMinutes() +
        agora.getSeconds() / 60;

    // Procura nos próximos sete dias
    for (let i = 0; i < 7; i++) {
        const data = new Date(agora);

        data.setDate(data.getDate() + i);

        const tipoDia = obterTipoDia(data);
        const horarios = linha.horarios[tipoDia];

        for (const horario of horarios) {
            const minutosPartida =
                converterParaMinutos(horario);

            const minutosAtePartida =
                i * 1440 + minutosPartida - minutosAgora;

            if (minutosAtePartida > 0) {
                return {
                    numero: linha.numero,
                    horario,
                    tipoDia,
                    dataPartida: new Date(
                        data.getFullYear(),
                        data.getMonth(),
                        data.getDate(),
                        Math.floor(minutosPartida / 60),
                        minutosPartida % 60
                    ),
                    minutosAtePartida: Math.ceil(
                        minutosAtePartida
                    )
                };
            }
        }
    }

    return null;
}


// 6. Encontra e ordena os próximos ônibus de todas as linhas
function obterProximosOnibus(linhas, agora = new Date()) {
    return linhas
        .map(linha => obterProximaPartida(linha, agora))
        .filter(resultado => resultado !== null)
        .sort((a, b) =>
            a.minutosAtePartida - b.minutosAtePartida
        );
}


// 7. Inicializa o sistema
async function iniciarSistema() {
    try {
        const momentoAtual = obterAgora();

        const linhas = await carregarLinhas();

        const proximosOnibus = obterProximosOnibus(
            linhas,
            momentoAtual.data
        );

        console.log('Horário atual:', momentoAtual.horarioFormatado);
        console.log('Tipo de dia:', momentoAtual.tipoDia);
        console.log('Próximos ônibus:', proximosOnibus);

        return proximosOnibus;

    } catch (erro) {
        console.error('Erro ao iniciar o sistema:', erro);
        return [];
    }
}


// Inicialização
iniciarSistema();
