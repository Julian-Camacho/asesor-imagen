const seasons = [
    Autum = {
        name: "Autum",
        colors: ["#7C4A31", "#7C5A32", "#7C6A33"],
        colorNames: ["Tierra", "Ocre", "Bronce"],
        text: ["Colores cálidos y terrosos que evocan la sensación de hojas caídas y naturaleza en transición.", "Tonos profundos y ricos que reflejan la calidez del otoño, ideales para crear un look acogedor y sofisticado.", "Colores que transmiten estabilidad y confort, perfectos para la temporada de otoño."]
    },
    Winter = {
        name: "Winter",
        colors: ["#4A90E2", "#50A0E2", "#60B0E2"],
        colorNames: ["Azul Cielo", "Azul Acero", "Azul Hielo"],
        text: ["Colores fríos y nítidos que recuerdan la pureza de la nieve y el hielo, ideales para un look elegante y moderno.", "Tonos intensos y contrastantes que reflejan la claridad del invierno, perfectos para destacar en cualquier ocasión.", "Colores que transmiten frescura y sofisticación, ideales para la temporada de invierno."]
    },
    Spring = {
        name: "Spring",
        colors: ["#7ED321", "#8ED321", "#9ED321"],
        colorNames: ["Verde Lima", "Verde Hierba", "Verde Manzana"],
        text: ["Colores frescos y vibrantes que simbolizan el renacimiento de la naturaleza, perfectos para un look juvenil y alegre.", "Tonos suaves y luminosos que reflejan la energía renovada de la primavera, ideales para un estilo fresco y natural.", "Colores que transmiten vitalidad y optimismo, perfectos para la temporada de primavera."]
    },
    Summer = {
        name: "Summer",
        colors: ["#F5A623", "#F5B623", "#F5C623"],
        colorNames: ["Naranja", "Melocotón", "Amarillo Sol"],
        text: ["Colores cálidos y brillantes que evocan la energía del sol y la alegría del verano, ideales para un look vibrante y dinámico.", "Tonos vivos y alegres que reflejan la diversión y la despreocupación del verano, perfectos para un estilo festivo y alegre.", "Colores que transmiten calidez y felicidad, ideales para la temporada de verano."]
    }
]

const container = document.querySelector('.sub-container');

seasons.forEach((season, i) => {
    container.innerHTML += `
        <div class="season-bg ${i === 0 ? 'active' : ''}" id="${season.name.toLowerCase()}" style="background-color: ${season.colors[0]}">
            <ul class="colors">
                ${season.colors.map((color, j) => 
                    `<li class="color-picker ${j === 0 ? 'active' : ''}"><input type="radio" name="${season.name.toLowerCase()}-color${j}" value="${color}" style="display: none;"/><label for="${season.name.toLowerCase()}-color${j}">${season.colorNames[j]}</label></li>`
                ).join('')}
            </ul>
            <div class="text-container">
            ${season.text.map((text, j) => 
                `<div class="text ${j === 0 ? 'active' : ''}">
                    <p>${text}</p>
                </div>`
            ).join('')}
            </div>
        </div>`;
});

document.getElementById('faceImage').addEventListener('change', function(event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function() {
        let output = document.getElementById('imagePreview');
        output.src = reader.result;
        output.style.display = 'block'; // Mostrar la imagen
    };
    reader.readAsDataURL(file);
}); 

const selector = document.querySelectorAll('.season-selector');
const seasonBg = document.querySelectorAll('.season-bg');
let bgActive = document.querySelector('.season-bg.active');

const colorPicker = bgActive.querySelectorAll('.color-picker');
const text = bgActive.querySelectorAll('.text');

colorPicker.forEach((e, i) => {
    colorPicker[i].addEventListener('click', () => {
        colorPicker.forEach((e, j) => {
            colorPicker[j].classList.remove('active');
            text[j].classList.remove('active');
        });
        colorPicker[i].classList.add('active');
        text[i].classList.add('active');
        bgActive.style.backgroundColor = colorPicker[i].firstChild.value;
    });
});

selector.forEach((cadaSelector, i) => {
    selector[i].addEventListener('click', () => {
        selector.forEach((cadaSelector, j) => {
            selector[j].classList.remove('active');
            seasonBg[j].classList.remove('active');
        });
        selector[i].classList.add('active');
        seasonBg[i].classList.add('active');

        const colorPicker = seasonBg[i].querySelectorAll('.color-picker');
        const text = seasonBg[i].querySelectorAll('.text');
        let bgActive = seasonBg[i];

        colorPicker.forEach((e, i) => {
            colorPicker[i].addEventListener('click', () => {
                colorPicker.forEach((e, j) => {
                    colorPicker[j].classList.remove('active');
                    text[j].classList.remove('active');
                });
                colorPicker[i].classList.add('active');
                text[i].classList.add('active');
                bgActive.style.backgroundColor = colorPicker[i].firstChild.value;
            });
        });
        
    });
});
