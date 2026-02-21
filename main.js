import './style.css'

document.querySelector('#app').innerHTML = `
  <!-- Ambient Glow Background -->
  <div class="ambient-glow"></div>
  
  <!-- Navbar -->
  <nav class="navbar">
    <a href="#" class="navbar-brand">
      <span class="navbar-emoji">🦹‍♀️</span>
      <span>MELISSA</span>
    </a>
    
    <div class="navbar-links">
      <a href="#features">Recursos</a>
      <a href="#pricing">Preços</a>
      <a href="#about">Sobre</a>
    </div>
    
    <button class="navbar-cta">Começar Agora</button>
  </nav>
  
  <!-- Hero Section -->
  <section class="hero">
    <div class="hero-badge">
      <span class="hero-badge-dot"></span>
      <span>CRM Inteligente com IA</span>
    </div>
    
    <h1 class="hero-title">
      Gestão que<br>Transforma Resultados
    </h1>
    
    <p class="hero-subtitle">
      Relacionamento inteligente com seus clientes. 
      Automatize, organize e conquiste mais com o poder da IA.
    </p>
    
    <button class="hero-cta">
      <span>Experimentar Grátis</span>
      <span>→</span>
    </button>
  </section>
  
  <!-- Features Section -->
  <section class="features" id="features">
    <h2 class="features-title">Recursos Poderosos</h2>
    
    <div class="features-grid">
      <div class="feature-card">
        <div class="feature-icon">🤖</div>
        <h3 class="feature-title">IA Integrada</h3>
        <p class="feature-text">
          Sugestões inteligentes, automação de tarefas e insights preditivos para suas vendas.
        </p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">📊</div>
        <h3 class="feature-title">Dashboard Intuitivo</h3>
        <p class="feature-text">
          Visualize métricas, funil de vendas e performance em tempo real com elegância.
        </p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🔗</div>
        <h3 class="feature-title">Integrações</h3>
        <p class="feature-text">
          Conecte WhatsApp, Telegram, e-mail e redes sociais em um só lugar.
        </p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">⚡</div>
        <h3 class="feature-title">Automação Total</h3>
        <p class="feature-text">
          Fluxos automáticos, follow-ups inteligentes e respostas programadas.
        </p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🔒</div>
        <h3 class="feature-title">Segurança</h3>
        <p class="feature-text">
          Criptografia ponta-a-ponta e compliance com LGPD. Seus dados protegidos.
        </p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">📱</div>
        <h3 class="feature-title">Mobile First</h3>
        <p class="feature-text">
          Acesse de qualquer lugar. App nativo iOS/Android em breve.
        </p>
      </div>
    </div>
  </section>
  
  <!-- Footer -->
  <footer class="footer">
    <p>© 2026 MELISSA CRM. Feito com competência e eficiência. 🦹‍♀️</p>
  </footer>
`

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
})
