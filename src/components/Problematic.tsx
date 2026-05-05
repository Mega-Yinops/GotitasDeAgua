import React from 'react'
import '../assets/styles/Problematic.css'

const Problematic: React.FC = () => {
  return (
    <section className="problematic">
      <div className="container">
        <h2>El Desafío Actual</h2>
        <h3 className="subtitle">El Desperdicio Invisible</h3>
        
        <div className="problematic-content">
          <div className="problem-description">
            <p>
              En comunidades como las aledañas al CETIS 119, el suministro de agua es limitado y, 
              sin embargo, se pierde una cantidad alarmante de este recurso debido a:
            </p>
          </div>

          <div className="problem-grid">
            <div className="problem-item">
              <div className="problem-icon">🔴</div>
              <h4>Fugas en Tuberías Viejas</h4>
              <p>Infraestructura obsoleta sin mantenimiento preventivo</p>
            </div>

            <div className="problem-item">
              <div className="problem-icon">🏠</div>
              <h4>Falta de Mantenimiento en Hogares</h4>
              <p>Goteos constantes en baños, tarjas y tinacos</p>
            </div>

            <div className="problem-item">
              <div className="problem-icon">👤</div>
              <h4>Cultura Poco Eficiente</h4>
              <p>Consumo sin conciencia del impacto ambiental</p>
            </div>

            <div className="problem-item">
              <div className="problem-icon">⏰</div>
              <h4>Falta de Reporte Oportuno</h4>
              <p>Fugas en vía pública sin ser reportadas</p>
            </div>
          </div>

          <div className="problem-critical">
            <p>
              <strong>El problema no es solo que "falte" agua, sino que la poca que llega se desperdicia 
              por descuidos técnicos o falta de reporte oportuno de las fugas en la vía pública.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Problematic
