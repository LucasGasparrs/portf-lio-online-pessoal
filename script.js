document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formContato");

    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();

            if (!nome.value || !email.value || !mensagem.value) {
                retorno.textContent = "Preencha todos os campos!";
                retorno.style.color = "red";
            } else {
                retorno.textContent = "Mensagem enviada!";
                retorno.style.color = "green";
                form.reset();
            }
        });
    }

});
