const container = document.getElementById('data-container');
const API_URL = 'https://rickandmortyapi.com/api/character';


const drawCards = (items) => {
    container.textContent = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';

        const imagen = document.createElement('img');
        imagen.src = item.image || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${item.url?.split('/')[6]}.png`;

        const nombre = document.createElement('h3');
        nombre.textContent = item.name;

        card.appendChild(imagen);
        card.appendChild(nombre);
        container.appendChild(card);
    });
};


const callfetch = async () => {
    console.log("Iniciando Fetch...");
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Servidor no responde");

        response.json()
            .then(res => drawCards(res.results))
            .catch(e => console.error("Error al procesar JSON", e));
    } catch (error) {
        alert("Error de conexión con Fetch. Intenta con un servidor local (Live Server).");
        console.error(error);
    }
};


const callaxios = async () => {
    console.log("Iniciando Axios...");
    try {
        await axios.get(API_URL)
            .then(res => drawCards(res.data.results))
            .catch(e => console.error("Error en respuesta de Axios", e));
    } catch (error) {
        alert("Error de red con Axios.");
        console.error(error);
    }
};
document.getElementById('btn-fetch').addEventListener('click', callfetch);
document.getElementById('btn-axios').addEventListener('click', callaxios);