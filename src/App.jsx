import { useState } from 'react'
import { Car, Search, Gauge, Fuel, Settings, Layers, Star, CheckCircle, Info } from 'lucide-react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    make: 'Toyota',
    model: 'Camry',
    year: 2018,
    volume: '2.5',
    fuel_type: '',
    transmission: null,
    body_type: null
  })

  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (name === 'year' ? parseInt(value) : value)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    const username = 'sapa_tech'
    const password = 'dQr2ssI57xD^'
    const auth = btoa(`${username}:${password}`)

    try {
      const response = await fetch('https://market.kazetalongrade.kz/microservice/api/v1/avg_car', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${auth}`
        },
        body: JSON.stringify({
          ...formData,
          is_new: false,
          authorized_dealer: true
        })
      })

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header className="header">
        <div className="logo-section">
          <Car size={48} className="car-icon-main" />
          <h1>Сервис оценки авто</h1>
        </div>
        <p className="subtitle">Узнайте среднюю стоимость вашего автомобиля за считанные секунды</p>
      </header>

      <main className="main-content">
        <section className="form-section">
          <div className="card">
            <div className="card-header">
              <Search size={20} />
              <h2>Параметры автомобиля</h2>
            </div>
            <form onSubmit={handleSubmit} className="car-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Марка</label>
                  <input type="text" name="make" value={formData.make} onChange={handleChange} placeholder="Напр. Toyota" required />
                </div>
                <div className="form-group">
                  <label>Модель</label>
                  <input type="text" name="model" value={formData.model} onChange={handleChange} placeholder="Напр. Camry" required />
                </div>
                <div className="form-group">
                  <label>Год выпуска</label>
                  <input type="number" name="year" value={formData.year} onChange={handleChange} min="1900" max="2026" required />
                </div>
                <div className="form-group">
                  <label>Объем двигателя</label>
                  <input type="text" name="volume" value={formData.volume} onChange={handleChange} placeholder="Напр. 2.5" required />
                </div>
                <div className="form-group">
                  <label>Тип топлива</label>
                  <select name="fuel_type" value={formData.fuel_type || ''} onChange={handleChange}>
                    <option value="">Не выбрано</option>
                    <option value="Бензин">Бензин</option>
                    <option value="Дизель">Дизель</option>
                    <option value="Газ-бензин">Газ-бензин</option>
                    <option value="Гибрид">Гибрид</option>
                    <option value="Электро">Электро</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Коробка передач</label>
                  <select name="transmission" value={formData.transmission || ''} onChange={handleChange}>
                    <option value="">Не выбрано</option>
                    <option value="Автомат">Автомат</option>
                    <option value="Механика">Механика</option>
                    <option value="Вариатор">Вариатор</option>
                    <option value="Робот">Робот</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Загрузка...' : 'Рассчитать стоимость'}
              </button>
            </form>
          </div>
        </section>

        <section className="result-section">
          {error && <div className="error-message"><Info size={20} /> {error}</div>}
          
          {!result && !loading && !error && (
            <div className="empty-state">
              <Car size={64} className="faded-icon" />
              <p>Введите данные автомобиля и нажмите «Рассчитать», чтобы увидеть результат</p>
            </div>
          )}

          {loading && (
            <div className="loading-state">
              <div className="loader"></div>
              <p>Анализируем рынок...</p>
            </div>
          )}

          {result && (
            <div className="result-card animate-fade-in">
              <div className="result-header">
                <CheckCircle size={24} className="success-icon" />
                <h3>Результат расчета</h3>
              </div>
              
              <div className="price-display">
                <div className="price-item main">
                  <span className="label">Средняя цена</span>
                  <span className="value">{(result.avg_price || 0).toLocaleString()} ₸</span>
                </div>
                {/*<div className="price-item calc">*/}
                {/*  <span className="label">Расчетная цена</span>*/}
                {/*  <span className="value">{(result.avg_price_calc || 0).toLocaleString()} ₸</span>*/}
                {/*</div>*/}
              </div>

              <div className="result-details">
                <div className="detail-item">
                  <Star size={16} />
                  <span><strong>Автомобиль:</strong> {result.make} {result.model} ({result.year})</span>
                </div>
                <div className="detail-item">
                  <Gauge size={16} />
                  <span><strong>Объем:</strong> {result.volume || '-'}</span>
                </div>
                {result.transmission && (
                  <div className="detail-item">
                    <Settings size={16} />
                    <span><strong>Трансмиссия:</strong> {result.transmission}</span>
                  </div>
                )}
                {result.fuel_type && (
                  <div className="detail-item">
                    <Fuel size={16} />
                    <span><strong>Топливо:</strong> {result.fuel_type}</span>
                  </div>
                )}
                <div className="detail-item">
                  <Layers size={16} />
                  <span><strong>Состояние:</strong> {result.year === 2026 ? 'Новый' : 'С пробегом'}</span>
                </div>
              </div>
              
              <div className="disclaimer">
                * Цены сформированы на основе текущих предложений на рынке.
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Сервис оценки авто</p>
      </footer>
    </div>
  )
}

export default App
