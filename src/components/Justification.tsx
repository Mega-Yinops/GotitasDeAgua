import React from 'react'
import '../assets/styles/Justification.css'

const Justification: React.FC = () => {
  return (
    <section className="justification">
      <div className="container">
        <h2>¿Por qué es urgente actuar?</h2>
        
        <div className="justification-content">
          <div className="justification-text">
            <h3>Justificación del Proyecto</h3>
            <p>
              El agua es un recurso vital no renovable. Justificamos este proyecto porque el impacto 
              de las fugas y el mal uso no solo afecta el bolsillo de las familias, sino que reduce la 
              presión del agua para toda la comunidad y agota los mantos acuíferos de la región.
            </p>
            <p className="highlight">
              Al concientizar a los estudiantes y vecinos, transformamos a cada ciudadano en un 
              <strong>"vigilante del agua"</strong>, asegurando que las futuras generaciones también 
              tengan acceso a este servicio esencial.
            </p>
          </div>

          <div className="justification-stats">
            <div className="stat-box">
              <h4>El Problema</h4>
              <ul>
                <li>💧 Suministro limitado</li>
                <li>🚫 Fugas no reportadas</li>
                <li>🏚️ Tuberías viejas</li>
                <li>📉 Presión reducida</li>
              </ul>
            </div>
            <div className="stat-box">
              <h4>La Solución</h4>
              <ul>
                <li>✅ Detección temprana</li>
                <li>📢 Reporte comunitario</li>
                <li>🎓 Educación técnica</li>
                <li>📈 Ahorro de agua</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Justification
