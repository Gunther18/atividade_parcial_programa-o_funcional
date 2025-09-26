

// CLOSURE 
const criarGerenciadorMensagens = () => {
    const container = document.getElementById('mensagens');
    
    return (tipo, mensagem) => {
        const div = document.createElement('div');
        div.className = tipo === 'erro' ? 'erro-validacao' : 'sucesso-cadastro';
        div.textContent = mensagem;
        
        container.appendChild(div);
        
        // Remover automaticamente após 5 segundos (apenas sucessos)
        if (tipo === 'sucesso') {
            setTimeout(() => div.remove(), 5000);
        }
        
        return div;
    };
};

// FUNÇÃO DE ALTA ORDEM 
const executarComValidacao = (dados, validacoes, callbackSucesso, callbackErro) => {
    const resultadosValidacao = validacoes.map(validacao => validacao(dados));
    
    // LIST COMPREHENSION (simulado com map+filter) - Coletar erros
    const erros = resultadosValidacao
        .filter(resultado => resultado !== null)
        .map(erro => erro);
    
    if (erros.length === 0) {
        callbackSucesso(dados);
    } else {
        callbackErro(erros);
    }
};

// FUNÇÃO LAMBDA (Arrow Function) para validar email
const validarEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Coleção de funções de validação (array de funções)
const validacoes = [
    // FUNÇÃO LAMBDA para validar nome
    dados => !dados.nome ? 'Nome é obrigatório' : 
             dados.nome.length < 3 ? 'Nome deve ter pelo menos 3 caracteres' : null,
    
    // FUNÇÃO LAMBDA para validar email
    dados => !dados.email ? 'Email é obrigatório' : 
             !validarEmail(dados.email) ? 'Email inválido' : null,
    
    // FUNÇÃO LAMBDA para validar senha
    dados => !dados.senha ? 'Senha é obrigatória' : 
             dados.senha.length < 6 ? 'Senha deve ter pelo menos 6 caracteres' : null,
    
    // FUNÇÃO LAMBDA para confirmar senha
    dados => dados.senha !== dados.confirmacaoSenha ? 'Senhas não coincidem' : null,
    
    // FUNÇÃO LAMBDA para validar termos
    dados => !dados.termos ? 'Você deve aceitar os termos de uso' : null
];

// Função principal
const iniciarAplicacao = () => {
    // CLOSURE sendo utilizada
    const exibirMensagem = criarGerenciadorMensagens();
    const form = document.getElementById('form_cad_aluno');
    const botaoCancelar = document.querySelector('.btn-secondary');
    
    // Coletar dados do formulário (FUNÇÃO LAMBDA)
    const coletarDados = () => ({
        nome: document.getElementById('nome').value.trim(),
        email: document.getElementById('email').value.trim(),
        senha: document.getElementById('senha').value,
        confirmacaoSenha: document.getElementById('confirmacaoSenha').value,
        termos: document.getElementById('termos').checked
    });
    
    // Limpar formulário (FUNÇÃO LAMBDA)
    const limparFormulario = () => form.reset();
    
    // Limpar mensagens (FUNÇÃO LAMBDA)
    const limparMensagens = () => {
        document.getElementById('mensagens').innerHTML = '';
    };
    
    // Simular envio de dados (FUNÇÃO DE ALTA ORDEM retornando Promise)
    const simularEnvioDados = dados => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                Math.random() > 0.1 ? resolve(dados) : reject('Erro de conexão com o servidor');
            }, 1500);
        });
    };
    
    // Handlers
    const handleSubmit = event => {
        event.preventDefault();
        limparMensagens();
        
        const dados = coletarDados();
        
        // USO DA FUNÇÃO DE ALTA ORDEM
        executarComValidacao(
            dados,
            validacoes,
            // Callback de sucesso (FUNÇÃO LAMBDA)
            dadosValidos => {
                simularEnvioDados(dadosValidos)
                    .then(() => {
                        exibirMensagem('sucesso', 'Cadastro realizado com sucesso!');
                        limparFormulario();
                    })
                    .catch(erro => exibirMensagem('erro', `Erro: ${erro}`));
            },
            // Callback de erro (FUNÇÃO LAMBDA)
            erros => {
                // LIST COMPREHENSION (simulado com forEach) - Exibir cada erro
                erros.forEach(erro => exibirMensagem('erro', erro));
            }
        );
    };
    
    const handleCancelar = () => {
        if (confirm('Deseja cancelar o cadastro?')) {
            limparFormulario();
            limparMensagens();
        }
    };
    
    // Adicionar event listeners
    form.addEventListener('submit', handleSubmit);
    botaoCancelar.addEventListener('click', handleCancelar);
    
    console.log('Aplicação de cadastro iniciada com programação funcional');
};

// Iniciar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', iniciarAplicacao);

// FUNÇÃO DE ALTA ORDEM que aplica transformação em array
const aplicarTransformacao = (array, transformacao) => array.map(transformacao);

