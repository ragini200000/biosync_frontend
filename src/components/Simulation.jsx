import { useState, useEffect } from 'react'
import BioSyncAPI from '../services/api'

const Simulation = () => {
  const [dnaSequence, setDnaSequence] = useState('')
  const [selectedDrug, setSelectedDrug] = useState('')
  const [availableDrugs, setAvailableDrugs] = useState([])
  const [filteredDrugs, setFilteredDrugs] = useState([])
  const [drugSearchQuery, setDrugSearchQuery] = useState('')
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [simulationMode, setSimulationMode] = useState('single') // 'single' or 'multiple'
  const [selectedDrugs, setSelectedDrugs] = useState([])
  const [simulationResults, setSimulationResults] = useState([])

  useEffect(() => {
    loadDrugs()
  }, [])

  useEffect(() => {
    if (drugSearchQuery) {
      searchDrugs(drugSearchQuery)
    } else {
      setFilteredDrugs(availableDrugs)
    }
  }, [drugSearchQuery, availableDrugs])

  const loadDrugs = async () => {
    try {
      const response = await BioSyncAPI.getAvailableDrugs()
      setAvailableDrugs(response.drugs)
      setFilteredDrugs(response.drugs)
    } catch (err) {
      setError('Failed to load available drugs')
    }
  }

  const searchDrugs = async (query) => {
    try {
      const response = await BioSyncAPI.getAvailableDrugs(query)
      setFilteredDrugs(response.drugs)
    } catch (err) {
      console.error('Search failed:', err)
      setFilteredDrugs(availableDrugs)
    }
  }

  const handleSinglePrediction = async () => {
    if (!dnaSequence || !selectedDrug) {
      setError('Please enter both DNA sequence and select a drug')
      return
    }

    setLoading(true)
    setError('')
    setPrediction(null)

    try {
      const result = await BioSyncAPI.predictAdverseReaction(dnaSequence, selectedDrug)
      setPrediction(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleMultipleSimulation = async () => {
    if (!dnaSequence || selectedDrugs.length === 0) {
      setError('Please enter DNA sequence and select at least one drug')
      return
    }

    setLoading(true)
    setError('')
    setSimulationResults([])

    try {
      const result = await BioSyncAPI.simulateMultipleDrugs(dnaSequence, selectedDrugs)
      setSimulationResults(result.results)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const toggleDrugSelection = (drug) => {
    if (selectedDrugs.includes(drug)) {
      setSelectedDrugs(selectedDrugs.filter(d => d !== drug))
    } else {
      setSelectedDrugs([...selectedDrugs, drug])
    }
  }

  const generateRandomDNA = () => {
    const bases = ['A', 'T', 'G', 'C']
    let randomDNA = ''
    for (let i = 0; i < 100; i++) {
      randomDNA += bases[Math.floor(Math.random() * bases.length)]
    }
    setDnaSequence(randomDNA)
  }

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Low': return 'text-green-400'
      case 'Medium': return 'text-yellow-400'
      case 'High': return 'text-red-400'
      default: return 'text-text-primary'
    }
  }

  const getRiskBgColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Low': return 'bg-green-500/20 border-green-500/50'
      case 'Medium': return 'bg-yellow-500/20 border-yellow-500/50'
      case 'High': return 'bg-red-500/20 border-red-500/50'
      default: return 'bg-primary/20 border-primary/50'
    }
  }

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-4 text-primary">
          AI Drug Response Simulation
        </h2>
        <p className="text-center text-text-secondary mb-12 max-w-3xl mx-auto">
          Enter a DNA sequence and select drugs to predict adverse reactions using our AI digital twin technology.
        </p>

        {/* Mode Selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-background/50 rounded-lg p-1 border border-primary/20">
            <button
              onClick={() => setSimulationMode('single')}
              className={`px-6 py-2 rounded-md transition-all ${
                simulationMode === 'single' 
                  ? 'bg-primary text-background' 
                  : 'text-text-primary hover:text-primary'
              }`}
            >
              Single Drug Prediction
            </button>
            <button
              onClick={() => setSimulationMode('multiple')}
              className={`px-6 py-2 rounded-md transition-all ${
                simulationMode === 'multiple' 
                  ? 'bg-primary text-background' 
                  : 'text-text-primary hover:text-primary'
              }`}
            >
              Multiple Drug Simulation
            </button>
          </div>
        </div>

        {/* DNA Sequence Input */}
        <div className="mb-8">
          <label className="block text-text-primary font-medium mb-4">
            DNA Sequence (A, T, G, C only)
          </label>
          <div className="flex gap-4">
            <textarea
              value={dnaSequence}
              onChange={(e) => setDnaSequence(e.target.value.toUpperCase())}
              placeholder="Enter DNA sequence (e.g., ATGCGATCG...)"
              className="flex-1 bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none"
              rows={3}
            />
            <button
              onClick={generateRandomDNA}
              className="px-4 py-2 bg-accent/20 border border-accent/30 text-accent rounded-lg hover:bg-accent/30 transition-all"
            >
              Generate Random
            </button>
          </div>
          <p className="text-sm text-text-secondary mt-2">
            Sequence length: {dnaSequence.length} bases
          </p>
        </div>

        {/* Single Drug Prediction */}
        {simulationMode === 'single' && (
          <div className="mb-8">
            <label className="block text-text-primary font-medium mb-4">
              Select Drug
            </label>
            
            {/* Drug Search Bar */}
            <div className="mb-4">
              <input
                type="text"
                value={drugSearchQuery}
                onChange={(e) => setDrugSearchQuery(e.target.value)}
                placeholder="Search drugs... (e.g., 'amox', 'ibu', 'para')"
                className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none"
              />
              <p className="text-sm text-text-secondary mt-2">
                {filteredDrugs.length} of {availableDrugs.length} drugs found
              </p>
            </div>

            {/* Drug Selection Dropdown */}
            <select
              value={selectedDrug}
              onChange={(e) => setSelectedDrug(e.target.value)}
              className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-text-primary focus:border-primary focus:outline-none"
            >
              <option value="">Choose a drug...</option>
              {filteredDrugs.map((drug) => (
                <option key={drug} value={drug}>
                  {drug}
                </option>
              ))}
            </select>
            
            {filteredDrugs.length === 0 && drugSearchQuery && (
              <p className="text-red-400 text-sm mt-2">
                No drugs found matching "{drugSearchQuery}"
              </p>
            )}
            
            <button
              onClick={handleSinglePrediction}
              disabled={loading || !dnaSequence || !selectedDrug}
              className="mt-4 w-full bg-primary text-background font-medium py-3 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all glow"
            >
              {loading ? 'Analyzing...' : 'Predict Adverse Reaction'}
            </button>
          </div>
        )}

        {/* Multiple Drug Simulation */}
        {simulationMode === 'multiple' && (
          <div className="mb-8">
            <label className="block text-text-primary font-medium mb-4">
              Select Drugs (Multiple)
            </label>
            
            {/* Drug Search Bar for Multiple Selection */}
            <div className="mb-4">
              <input
                type="text"
                value={drugSearchQuery}
                onChange={(e) => setDrugSearchQuery(e.target.value)}
                placeholder="Search drugs... (e.g., 'amox', 'ibu', 'para')"
                className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none"
              />
              <p className="text-sm text-text-secondary mt-2">
                {filteredDrugs.length} of {availableDrugs.length} drugs found
              </p>
            </div>

            {/* Drug Selection Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-48 overflow-y-auto border border-primary/20 rounded-lg p-4">
              {filteredDrugs.map((drug) => (
                <label key={drug} className="flex items-center space-x-2 cursor-pointer hover:bg-primary/10 p-2 rounded transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedDrugs.includes(drug)}
                    onChange={() => toggleDrugSelection(drug)}
                    className="rounded border-primary/30 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-text-primary">{drug}</span>
                </label>
              ))}
            </div>
            
            {filteredDrugs.length === 0 && drugSearchQuery && (
              <p className="text-red-400 text-sm mt-2">
                No drugs found matching "{drugSearchQuery}"
              </p>
            )}
            
            <p className="text-sm text-text-secondary mt-2">
              Selected: {selectedDrugs.length} drugs
            </p>
            
            <button
              onClick={handleMultipleSimulation}
              disabled={loading || !dnaSequence || selectedDrugs.length === 0}
              className="mt-4 w-full bg-accent text-background font-medium py-3 rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? 'Simulating...' : 'Run Multi-Drug Simulation'}
            </button>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
            {error}
          </div>
        )}

        {/* Single Prediction Results */}
        {prediction && simulationMode === 'single' && (
          <div className="mb-8 p-6 bg-background/30 rounded-lg border border-primary/20">
            <h3 className="font-display text-2xl font-bold text-primary mb-4">
              Prediction Results
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-text-primary mb-2">Risk Assessment</h4>
                <div className={`p-4 rounded-lg border ${getRiskBgColor(prediction.prediction.risk_level)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-text-primary">Risk Level</span>
                    <span className={`font-bold ${getRiskColor(prediction.prediction.risk_level)}`}>
                      {prediction.prediction.risk_level}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-text-primary">
                    {prediction.prediction.adverse_probability}%
                  </div>
                  <div className="text-sm text-text-secondary">
                    Probability of adverse reaction
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-text-primary mb-2">Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Drug:</span>
                    <span className="text-text-primary">{prediction.input.drug}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Sequence Length:</span>
                    <span className="text-text-primary">{prediction.input.sequence_length} bases</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Confidence:</span>
                    <span className="text-text-primary">{prediction.prediction.confidence}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Model:</span>
                    <span className="text-text-primary">{prediction.model_info.model_type}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Multiple Simulation Results */}
        {simulationResults.length > 0 && simulationMode === 'multiple' && (
          <div className="mb-8">
            <h3 className="font-display text-2xl font-bold text-primary mb-4">
              Simulation Results
            </h3>
            <div className="grid gap-4">
              {simulationResults.map((result, index) => (
                <div key={index} className="p-4 bg-background/30 rounded-lg border border-primary/20">
                  {result.error ? (
                    <div className="text-red-400">
                      <strong>{result.drug}:</strong> {result.error}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-text-primary">{result.drug}</h4>
                        <div className="text-sm text-text-secondary">
                          Confidence: {result.confidence}%
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${getRiskColor(result.risk_level)}`}>
                          {result.adverse_probability}%
                        </div>
                        <div className={`text-sm ${getRiskColor(result.risk_level)}`}>
                          {result.risk_level} Risk
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Simulation
