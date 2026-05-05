import React from 'react'
import '../assets/styles/Objective.css'

const Objective: React.FC = () => {
  return (
    <section className="objective">
      <div className="container">
        <h2>Nuestro Objetivo</h2>
        
        <div className="main-objective">
          <div className="objective-card main">
            <div className="icon">🎯</div>
            <h3>Meta Principal</h3>
            <p>
              Fomentar una cultura de responsabilidad y cuidado del agua en la comunidad del CETIS 119 
              mediante la identificación temprana de fugas y la implementación de acciones correctivas, 
              reduciendo el desperdicio del recurso en un corto y mediano plazo.
            </p>
          </div>
        </div>

        <div className="specific-objectives">
          <div className="objective-card">
            <div className="icon">💧</div>
            <h3>Objetivo Específico 1</h3>
            <p>
              Informar a la comunidad sobre cómo detectar fugas domésticas sencillas 
              (baños, tarjas, tinacos).
            </p>
          </div>

          <div className="objective-card">
            <div className="icon">🔧</div>
            <h3>Objetivo Específico 2</h3>
            <p>
              Crear un canal o cultura de reporte para las fugas en los alrededores del plantel.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Objective
