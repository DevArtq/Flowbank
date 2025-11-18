import React, { useEffect, useState } from 'react'

export default function ExchangeRates(){
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    fetchRates()
  }, [])

  const fetchRates = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD')
      if (!response.ok) throw new Error('Falha ao buscar cotações')
      const data = await response.json()
      const usdToBrl = data.rates.BRL
      const eurToBrl = 6.16  // taxa fixa: 1 EUR = 6,16 BRL
      const gbpToBrl = 6.98  // taxa fixa: 1 GBP = 6,98 BRL
      
      setRates({
        usd: usdToBrl,
        eur: eurToBrl,
        gbp: gbpToBrl,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      })
      setError('')
    } catch (err) {
      setError('Não foi possível carregar as cotações')
      console.warn(err)
    } finally {
      setLoading(false)
    }
  }

  // calcula o valor convertido (entrada é NA MOEDA estrangeira)
  const convertValue = (rate) => {
    const val = parseFloat(inputValue)
    if (Number.isNaN(val) || val <= 0) return '0,00'
    return (val * rate).toFixed(2).replace('.', ',')
  }

  // formata taxa por 1 unidade (ex: 1 USD = R$ X)
  const formatRate = (rate, decimals = 2) => {
    return Number(rate).toFixed(decimals).replace('.', ',')
  }

  return (
    <div style={{padding:'12px 0'}}>
      {loading && <div style={{fontSize:14, color:'var(--muted)'}}>Carregando cotações...</div>}
      {error && <div style={{fontSize:14, color:'var(--danger)'}}>{error}</div>}
      {rates && !loading && (
        <div>
          {/* Input agora indica valor NA MOEDA estrangeira (ex: 1) */}
          <div style={{marginBottom:16, padding:12, background:'#f9fafb', borderRadius:8, border:'1px solid #e5e7eb'}}>
            <label style={{fontSize:12, color:'var(--muted)', display:'block', marginBottom:6}}>
              Converter valor (digite na moeda estrangeira, ex.: 1)
            </label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ex.: 1"
              style={{
                width:'100%',
                padding:'10px 12px',
                border:'1px solid #0b5cff',
                borderRadius:6,
                fontSize:14,
                boxSizing:'border-box'
              }}
            />
          </div>

          {/* Grid com cotações e conversões (agora mostra "MOEDA 1 = R$ X" e "MOEDA {v} = R$ Y") */}
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:12, marginBottom:12}}>
            {/* USD → BRL */}
            <div style={{padding:12, background:'#f0f9ff', borderRadius:8, border:'1px solid #0b5cff'}}>
              <div style={{fontSize:12, color:'var(--muted)', marginBottom:4}}>USD → BRL</div>
              <div style={{fontSize:14, color:'#0b5cff', marginBottom:8}}>USD 1 = R$ {formatRate(rates.usd)}</div>
              <div style={{fontSize:18, fontWeight:700, color:'#0b5cff'}}>R$ {formatRate(rates.usd)}</div>
              {inputValue && (
                <div style={{fontSize:12, marginTop:8, background:'#ffffff', padding:8, borderRadius:4, border:'1px solid #0b5cff', color:'#0b5cff', fontWeight:600}}>
                  USD {inputValue} = R$ {convertValue(rates.usd)}
                </div>
              )}
            </div>

            {/* EUR → BRL */}
            <div style={{padding:12, background:'#f0fdf4', borderRadius:8, border:'1px solid #10b981'}}>
              <div style={{fontSize:12, color:'var(--muted)', marginBottom:4}}>EUR → BRL</div>
              <div style={{fontSize:14, color:'#10b981', marginBottom:8}}>EUR 1 = R$ {formatRate(rates.eur)}</div>
              <div style={{fontSize:18, fontWeight:700, color:'#10b981'}}>R$ {formatRate(rates.eur)}</div>
              {inputValue && (
                <div style={{fontSize:12, marginTop:8, background:'#ffffff', padding:8, borderRadius:4, border:'1px solid #10b981', color:'#10b981', fontWeight:600}}>
                  EUR {inputValue} = R$ {convertValue(rates.eur)}
                </div>
              )}
            </div>

            {/* GBP → BRL */}
            <div style={{padding:12, background:'#fce7f3', borderRadius:8, border:'1px solid #ec4899'}}>
              <div style={{fontSize:12, color:'var(--muted)', marginBottom:4}}>GBP → BRL</div>
              <div style={{fontSize:14, color:'#ec4899', marginBottom:8}}>GBP 1 = R$ {formatRate(rates.gbp)}</div>
              <div style={{fontSize:18, fontWeight:700, color:'#ec4899'}}>R$ {formatRate(rates.gbp)}</div>
              {inputValue && (
                <div style={{fontSize:12, marginTop:8, background:'#ffffff', padding:8, borderRadius:4, border:'1px solid #ec4899', color:'#ec4899', fontWeight:600}}>
                  GBP {inputValue} = R$ {convertValue(rates.gbp)}
                </div>
              )}
            </div>
          </div>

          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:8, borderTop:'1px solid #e5e7eb'}}>
            <div style={{fontSize:12, color:'var(--muted)'}}>
              Atualizado às {rates.timestamp}
            </div>
            <button
              onClick={fetchRates}
              style={{
                background:'transparent',
                border:'1px solid #0b5cff',
                color:'#0b5cff',
                padding:'6px 12px',
                borderRadius:6,
                cursor:'pointer',
                fontSize:12,
                fontWeight:600
              }}
            >
              Atualizar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
