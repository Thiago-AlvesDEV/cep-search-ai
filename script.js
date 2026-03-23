async function buscarCEP() {
    const cepInput = document.getElementById("cep").value;
    const resultado = document.getElementById("resultado");
    const iaDiv = document.getElementById("ia");

    // 🔹 Limpa o CEP (remove tudo que não for número)
    const cep = cepInput.replace(/\D/g, "");

    // 🔹 Validação
    if (cep.length !== 8) {
        resultado.innerHTML = "Digite um CEP válido com 8 números.";
        iaDiv.innerHTML = "";
        return;
    }

    // 🔹 Loading
    resultado.innerHTML = '<p class="loading">Buscando informações...</p>';
    iaDiv.innerHTML = "";

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
            resultado.innerHTML = "CEP não encontrado.";
            return;
        }

        // 🔹 Exibe os dados do CEP
        resultado.innerHTML = `
            <p><strong>Rua:</strong> ${dados.logradouro}</p>
            <p><strong>Bairro:</strong> ${dados.bairro}</p>
            <p><strong>Cidade:</strong> ${dados.localidade}</p>
            <p><strong>Estado:</strong> ${dados.uf}</p>
        `;

        //  IA SIMULADA
        iaDiv.innerHTML = '<p class="loading">Gerando análise com IA...</p>';

        setTimeout(() => {
            const respostaIA = gerarDescricaoIA(dados);
            iaDiv.innerHTML = `<strong>IA:</strong> ${respostaIA}`;
        }, 1000);

    } catch (erro) {
        resultado.innerHTML = "Erro ao buscar o CEP.";
        console.error(erro);
    }
}

//  Função de IA simulada
function gerarDescricaoIA(dados) {
    return `A região de ${dados.bairro}, em ${dados.localidade} - ${dados.uf}, 
    é uma área urbana com infraestrutura básica, presença de comércios locais, 
    acesso a transporte e serviços essenciais. Uma localização adequada para 
    moradia e atividades do dia a dia.`;
}

// 🔹 Função limpar
function limpar() {
    document.getElementById("cep").value = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("ia").innerHTML = "";
}