import React from 'react'
import '../assets/styles/Solution.css'

const Solution: React.FC = () => {
  return (
    <section className="solution">
      <div className="container">
        <h2>Nuestra Propuesta de Acción</h2>
        <p className="intro">Equipo "Gotitas de Agua" - Tres Ejes Principales</p>

        <div className="solution-axes">
          <div className="axis">
            <div className="axis-icon">🔍</div>
            <h3>Detección y Reporte</h3>
            <p>
              Crear una red comunitaria vía grupos o redes sociales donde se mapeen las fugas activas 
              para presionar a las autoridades correspondientes.
            </p>
            <ul>
              <li>Mapeo de fugas activas</li>
              <li>Red comunitaria</li>
              <li>Presión a autoridades</li>
            </ul>
          </div>

          <div className="axis">
            <div className="axis-icon">📚</div>
            <h3>Educación Técnica</h3>
            <p>
              Realizar talleres básicos de plomería e infografías que enseñen a cambiar empaques 
              o válvulas, evitando el goteo constante.
            </p>
            <ul>
              <li>Talleres de plomería</li>
              <li>Infografías educativas</li>
              <li>Empoderamiento comunitario</li>
            </ul>
          </div>

          <div className="axis">
            <div className="axis-icon">📍</div>
            <h3>Campaña de Vigilancia</h3>
            <p>
              Instalar señalética en puntos estratégicos que recuerde el uso correcto de llaves 
              y la importancia de cerrar el paso si no se utiliza.
            </p>
            <ul>
              <li>Señalética estratégica</li>
              <li>Concientización constante</li>
              <li>Recordatorios visuales</li>
            </ul>
          </div>
        </div>

        <div className="solution-cta">
          <p>
            Juntos, podemos transformar a cada ciudadano en un <strong>"vigilante del agua"</strong> 
            y asegurar un futuro sostenible.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Solution
