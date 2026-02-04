const owX = document.getElementById('ow-x');
const owZ = document.getElementById('ow-z');
const nX = document.getElementById('n-x');
const nZ = document.getElementById('n-z');
const yCoord = document.getElementById('y-coord');
const comando = document.getElementById('comando');

// Función para actualizar el texto del comando /tp
function actualizarComando(x, z) {
    const y = yCoord.value || 64;
    comando.innerText = `/tp @s ${x} ${y} ${z}`;
}

// Cuando escribes en Overworld
function deOverworldANether() {
    nX.value = Math.floor(owX.value / 8);
    nZ.value = Math.floor(owZ.value / 8);
    actualizarComando(owX.value || 0, owZ.value || 0);
}

// Cuando escribes en Nether
function deNetherAOverworld() {
    owX.value = nX.value * 8;
    owZ.value = nZ.value * 8;
    actualizarComando(owX.value || 0, owZ.value || 0);
}

// Escuchar los eventos
owX.addEventListener('input', deOverworldANether);
owZ.addEventListener('input', deOverworldANether);
nX.addEventListener('input', deNetherAOverworld);
nZ.addEventListener('input', deNetherAOverworld);
yCoord.addEventListener('input', () => actualizarComando(owX.value || 0, owZ.value || 0));

// Función para copiar
function copiar() {
    navigator.clipboard.writeText(comando.innerText);
    alert("¡Comando copiado al portapapeles!");
}