const btn = document.getElementById("btn");
const divList = document.getElementById("ft_list");
const cookie_Name = "ft_list";

function saveCookies() {
    const paragrafos = divList.querySelectorAll(".item p");
    const itens = Array.from(paragrafos).map((p) => p.textContent);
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
    const newDiv = document.createElement("div");
    const p = document.createElement("p");

    newDiv.className = "item";
    p.textContent = texto;

    newDiv.addEventListener("click", () => {
            const confirmar = confirm(`Quer mesmo remover "${p.textContent}"?`);
            if (confirmar) {
                newDiv.remove();
                saveCookies();
            }
    });
    newDiv.appendChild(p);
    return newDiv;
}

function restoreList(){
    const itensGuardados = loadCookies();
    itensGuardados.forEach((texto) => {
        divList.appendChild(createItem(texto));
    })
}


btn.addEventListener("click", () => {
    const texto = prompt("Escreva aqui", "")

    if (texto !== null && texto.trim() !== ""){
        divList.prepend(createItem(texto.trim()));
        saveCookies();
    }
});

restoreList();