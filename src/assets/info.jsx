function Info() {
  return (
    <section id="proyectos" className="info-container">

      <div className="info-image">
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.eqQ64L30khOQUP9a3vD_RQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="Imagen informativa"
        />
      </div>

      <div id="informacion" className="info-text">
        <h2>¿Que son los componentes y como funcionan?</h2>

        <p>
          Un componente es una pieza independiente y reutilizable de la interfaz de usuario. Funciona como un bloque de construcción que permite dividir una aplicación en partes más pequeñas y organizadas. Por ejemplo, un botón, una tarjeta de información o una barra de navegación pueden ser componentes.
        </p>

        <p>
          Los componentes funcionan recibiendo datos (llamados props) y devolviendo elementos visuales que se muestran en la pantalla. React se encarga de actualizar automáticamente la interfaz cuando los datos cambian, permitiendo crear aplicaciones dinámicas e interactivas de manera eficiente.
        </p>

        <p>
          React facilita la organización del código y permite reutilizar
          componentes para construir aplicaciones más escalables y
          fáciles de mantener.
        </p>
      </div>

    </section>
  );
}

export default Info;