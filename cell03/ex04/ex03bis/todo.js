const $btn = $("#btn");
const $divList = $("#ft_list");
const cookie_Name = "ft_list";

function saveCookies() {
    const $paragrafos = $divList.find(".item p");
    const itens = $paragrafos.map((_, p) => $(p).text()).get();
    const valorCodificado = encodeURIComponent(JSON.stringify(itens));
    const trintaDias = 60 * 60 * 24 * 30;
    document.cookie = `${cookie_Name}=${valorCodificado}; max-age=${trintaDias}; path=/; SameSite=Lax`;
}

function loadCookies() {
    const cookies = document.cookie.split("; ");
    const encontrado = cookies.find((c) => c.startsWith(`${cookie_Name}=`))

    if (!encontrado) return [];

    const valorbruto = encontrado.slice(cookie_Name.length + 1);

    try {
        const dados = JSON.parse(decodeURIComponent(valorbruto));
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

function createItem(texto) {
    const $p = $("<p>").text(texto);
    const $newDiv = $("<div>").addClass("item").append($p);

    $newDiv.on("click", () => {
            const confirmar = confirm(`Quer mesmo remover "${$p.text()}"?`);
            if (confirmar) {
                $newDiv.remove();
                saveCookies();
            }
    });

    return $newDiv;
}

function restoreList(){
    const itensGuardados = loadCookies();
    itensGuardados.forEach((texto) => {
        $divList.append(createItem(texto));
    })
}

$btn.on("click", () => {
    const texto = prompt("Escreva aqui", "")

    if (texto !== null && texto.trim() !== ""){
        $divList.prepend(createItem(texto.trim()));
        saveCookies();
    }
});

restoreList();