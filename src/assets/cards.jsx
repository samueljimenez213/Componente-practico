function Cards(){
    return(
<body>
    <section id="Cards" class= "cards-container">
        <div class="card">
          <div class="card_landing">
              <h6> Componentes </h6>
          </div>
          <div class="card_info">
            <div class="head">
              <p class="title"> Estructura de React  </p>
            </div>
            <div class="content">
              <h1>La estructura de react esta hecha bada en el "main.jsx" ya que es el interruptor de todo sin este no puede funcionar el programa despues sigue el "app.jsx" donde se unen todas las funciones ubicadas en asset ya sean el hero o las cards todas tienen que ir en "app.jsx"</h1>
            </div>
          </div>
        </div>
        <p>
        </p>
        <div class="card">
          <div class="card_landing1">
              <h6> Saludos </h6>
          </div>
          <div class="card_info">
            <div class="head">
              <p class="title"> Carta que fue reutilizada </p>
            </div>
            <div class="content">
              <h1>Presiona el boton si quieres volver al hero</h1>
            </div>

            <div class="action"> 
              <a href="#comienzo" class="btn"> Volver </a>
            </div>
          </div>
        </div>
      </section>
</body>
);
}

export default Cards;