import React, { useState, useMemo } from 'react';
import DynamicForm from './components/DynamicForm';
import { getFormSchema } from './components/sampleSchema';
import './App.css';

function App() {
  const [validationEngine, setValidationEngine] = useState('custom'); 
  const [stateChange, setStateChange] = useState('onChange'); 

  const handleFormSubmit = (data) => {
    console.log('Form Submitted successfully:', data);
  };

  const activeSchema = useMemo(() => getFormSchema(validationEngine), [validationEngine]);

  return (
    <div className="app-container" style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem', width: '100%', maxWidth: '600px' }}>
        <h1 style={{ color: '#111827', fontSize: '2rem', fontWeight: 'bold' }}>Config-Driven Form</h1>
      

        <div style={{ marginTop: '1.5rem', background: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          <div>
            <h3 style={{ margin: '0 0 0.8rem 0', fontSize: '1rem', color: '#111827', fontWeight: '600' }}>Validation Options</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <input type="radio" value="custom" checked={validationEngine === 'custom'} onChange={(e) => setValidationEngine(e.target.value)} />
                Custom
              </label>
              <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <input type="radio" value="zod" checked={validationEngine === 'zod'} onChange={(e) => setValidationEngine(e.target.value)} />
                Zod
              </label>
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '0' }} />

          <div>
            <h3 style={{ margin: '0 0 0.8rem 0', fontSize: '1rem', color: '#111827', fontWeight: '600' }}>State Change</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <input type="radio" value="onChange" checked={stateChange === 'onChange'} onChange={(e) => setStateChange(e.target.value)} />
                On Change
              </label>
              <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <input type="radio" value="onBlur" checked={stateChange === 'onBlur'} onChange={(e) => setStateChange(e.target.value)} />
                On Blur
              </label>
              <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <input type="radio" value="onSubmit" checked={stateChange === 'onSubmit'} onChange={(e) => setStateChange(e.target.value)} />
                On Submit
              </label>
            </div>
          </div>

        </div>
      </header>

      <main style={{ width: '100%', maxWidth: '600px' }}>
        <DynamicForm key={validationEngine} config={activeSchema} onSubmit={handleFormSubmit} validationMode={stateChange} />
      </main>
    </div>
  );
}

export default App;
