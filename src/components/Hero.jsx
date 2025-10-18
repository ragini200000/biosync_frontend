const Hero = ({ onNavigate }) => {
  return (
    <section className="relative flex items-center justify-center text-center min-h-screen px-4 py-20">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="w-full h-full" style={{
          background: 'radial-gradient(ellipse at center, #8C52FF, transparent, transparent)'
        }}></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-text-primary leading-tight">
          Reprogramming Medicine<br/>
          Through <span className="text-primary">AI Twins.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-text-secondary">
          BioSync creates digital replicas of patients to predict drug responses with precision.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => onNavigate('technology')}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-primary text-background font-medium rounded-full text-lg hover:scale-105 transform transition-all duration-300 glow"
          >
            Explore Project
          </button>
          <button 
            onClick={() => onNavigate('simulation')}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border text-text-primary font-medium rounded-full text-lg transform transition-all duration-300 hover:bg-primary/20 hover:border-primary/50" 
            style={{
              backgroundColor: 'rgba(140, 82, 255, 0.1)',
              borderColor: 'rgba(140, 82, 255, 0.3)'
            }}
          >
            Try Simulation
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
