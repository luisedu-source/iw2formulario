 $('#bt').click(function () {
            let nome = $('#nome').val().trim();
            let email = $('#email').val().trim();
            let idade = $('#idade').val().trim();
            let genero = $('#genero').val();
            let ocupacao = $('#ocupacao').val();

            if (!nome || !email || !idade || !genero || !ocupacao) {
                alert('Por favor, preencha todos os campos.');
                return;
            }
            let ficha = `
                <div class="card ficha">
                    <div class="card-body">
                        <h6 class="card-subtitle mb-2 text-muted">Ficha Cadastral</h6>
                        <p><strong>Nome:</strong> ${nome}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Idade:</strong> ${idade}</p>
                        <p><strong>Gênero:</strong> ${genero}</p>
                        <p><strong>Ocupação:</strong> ${ocupacao}</p>
                        <button class="btn btn-sm btn-danger btn-deletar">Deletar</button>
                    </div>
                </div>
            `;
            $('#resultado').append(ficha);
            $('#formCadastro')[0].reset();
        });
        $(document).on('click', '.btn-deletar', function () {
            $(this).closest('.card').remove();
        });