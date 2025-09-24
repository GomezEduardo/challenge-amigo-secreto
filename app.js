// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// I) Crear un array para almacenar los nombres
let amigos = [];

// II) Implementa una función para agregar amigos
function adicionarAmigo() {
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  if (nome === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  amigos.push(nome);
  input.value = "";
}

// III) Implementa una función para actualizar la lista de amigos
function mostrarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

// IV) Implementa una función para sortear los amigos
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos para sortear.");
    return;
  }

  const indiceSorteado = Math.floor(Math.random() * amigos.length);
  const resultado = amigos[indiceSorteado];

  const elementoResultado = document.getElementById("resultado");
  elementoResultado.innerHTML = `El amigo secreto es: ${resultado}`;
}