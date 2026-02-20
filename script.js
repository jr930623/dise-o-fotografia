// ================= DISEÑO =================
const diseno = [
  { titulo: "Branding Restaurante", imagen: "img/diseno1.jpg" },
  { titulo: "Diseño Redes Sociales", imagen: "img/diseno2.jpg" },
  { titulo: "Manual de Marca", imagen: "img/diseno3.jpg" },
];

// ================= PRODUCTO =================
const producto = [
  { titulo: "Producto Cosmético", imagen: "img/producto1.jpg" },
  { titulo: "Botella Comercial", imagen: "img/producto2.jpg" },
  { titulo: "Electrónica", imagen: "img/producto3.jpg" },
  { titulo: "Accesorios", imagen: "img/producto4.jpg" },
];

// ================= DEPORTIVA =================
const deportiva = [
  { titulo: "Fútbol Profesional", imagen: "img/deporte1.jpg" },
  { titulo: "Entrenamiento Gym", imagen: "img/deporte2.jpg" },
  { titulo: "Evento Deportivo", imagen: "img/deporte3.jpg" },
];

// ================= ARQUITECTURA =================
const arquitectura = [
  { titulo: "Edificio Corporativo", imagen: "img/arq1.jpg" },
  { titulo: "Interior Moderno", imagen: "img/arq2.jpg" },
  { titulo: "Proyecto Residencial", imagen: "img/arq3.jpg" },
];

function cargar(lista, id) {
  const contenedor = document.getElementById(id);

  lista.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <img src="${item.imagen}" alt="${item.titulo}">
            <h4>${item.titulo}</h4>
        `;

    contenedor.appendChild(card);
  });
}

cargar(diseno, "disenoGrid");
cargar(producto, "productoGrid");
cargar(deportiva, "deportivaGrid");
cargar(arquitectura, "arquitecturaGrid");
