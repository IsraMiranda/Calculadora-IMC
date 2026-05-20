/* ═══════════════════════════════════════════════════════════
   CALCULADORA IMC — app.js
   Lógica principal: cálculo, validación, resultado y UI
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── Constantes IMC (estándar OMS) ──────────────────────── */
const IMC_CATEGORIES = [
  {
    id: 'underweight',
    label: 'Bajo Peso',
    min: 0,
    max: 18.49,
    color: '#38bdf8',
    alertType: 'info',
    icon: '⚠️',
    alertTitle: '¡Atención! Peso bajo',
    alertMsg:
      'Tu IMC indica que estás por debajo del peso saludable recomendado. Esto puede afectar tu salud y sistema inmunológico.',
    recommendations: [
      { icon: '🍽️', text: 'Aumenta el aporte calórico con alimentos nutritivos: nueces, aguacate, leguminosas, carnes magras y lácteos.' },
      { icon: '💪', text: 'Incorpora ejercicios de fuerza y resistencia para ganar masa muscular de manera progresiva.' },
      { icon: '🩺', text: 'Visita a tu médico para descartar causas subyacentes (malabsorción, enfermedades crónicas, etc.).' },
      { icon: '🥗', text: 'Considera una consulta con un nutriólogo para un plan alimenticio personalizado e hipercalórico.' },
      { icon: '💊', text: 'Evalúa con tu médico si presentas deficiencias de hierro, vitamina D, B12 u otros micronutrientes.' },
      { icon: '😴', text: 'Duerme entre 7 y 9 horas por noche para favorecer la recuperación y el aumento de masa corporal.' },
    ],
  },
  {
    id: 'normal',
    label: 'Peso Normal',
    min: 18.5,
    max: 24.99,
    color: '#4ade80',
    alertType: 'success',
    icon: '🎉',
    alertTitle: '¡Felicitaciones! Peso saludable',
    alertMsg:
      'Tu IMC se encuentra dentro del rango óptimo establecido por la OMS. Mantén tus hábitos saludables para conservar este resultado.',
    recommendations: [
      { icon: '🥦', text: 'Mantén una dieta equilibrada: incluye frutas, verduras, proteínas magras, cereales integrales y grasas saludables.' },
      { icon: '🏃', text: 'Realiza al menos 150 minutos de actividad aeróbica moderada o 75 minutos de ejercicio intenso por semana (OMS).' },
      { icon: '💧', text: 'Consume entre 2 y 3 litros de agua diaria para mantener una hidratación óptima.' },
      { icon: '😴', text: 'Duerme de 7 a 9 horas por noche; el sueño es esencial para regular el metabolismo.' },
      { icon: '🩺', text: 'Realiza chequeos médicos anuales para monitorear presión arterial, glucosa y colesterol.' },
      { icon: '🧘', text: 'Gestiona el estrés con técnicas como meditación, yoga o respiración consciente.' },
    ],
  },
  {
    id: 'overweight',
    label: 'Sobrepeso',
    min: 25,
    max: 29.99,
    color: '#facc15',
    alertType: 'warning',
    icon: '⚠️',
    alertTitle: 'Sobrepeso detectado',
    alertMsg:
      'Tu IMC indica sobrepeso. Aunque no es una urgencia, es el momento ideal para adoptar cambios en tu estilo de vida antes de que avance.',
    recommendations: [
      { icon: '🥗', text: 'Reduce el consumo de alimentos ultraprocesados, bebidas azucaradas, frituras y exceso de harinas refinadas.' },
      { icon: '🏃', text: 'Aumenta tu actividad física: camina 10,000 pasos al día o realiza 30 minutos de ejercicio cardiovascular 5 días a la semana.' },
      { icon: '🍽️', text: 'Practica el control de porciones: usa platos más pequeños y come despacio, prestando atención a las señales de saciedad.' },
      { icon: '🩺', text: 'Consulta a tu médico para medir tu perímetro abdominal, presión arterial, glucosa en ayuno y perfil lipídico.' },
      { icon: '💊', text: 'Evita el sedentarismo prolongado: levántate y muévete al menos 2 minutos cada hora si trabajas sentado.' },
      { icon: '🧘', text: 'Controla el estrés y la ansiedad, ya que son factores que favorecen el aumento de peso.' },
    ],
  },
  {
    id: 'obese1',
    label: 'Obesidad Grado I',
    min: 30,
    max: 34.99,
    color: '#fb923c',
    alertType: 'danger',
    icon: '🚨',
    alertTitle: 'Obesidad Grado I',
    alertMsg:
      'Tu IMC indica obesidad de primer grado. Esto representa un riesgo moderado-alto para enfermedades cardiovasculares, diabetes tipo 2 e hipertensión.',
    recommendations: [
      { icon: '🩺', text: 'Acude con tu médico para una evaluación integral: glucosa, presión arterial, perfil lipídico y función hepática.' },
      { icon: '🥗', text: 'Trabaja con un nutriólogo para un plan hipocalórico estructurado; reducir 500-1000 kcal/día puede producir pérdida gradual y sostenida.' },
      { icon: '🏋️', text: 'Combina ejercicio aeróbico (caminar, nadar, bicicleta) con ejercicios de fuerza al menos 5 veces por semana.' },
      { icon: '🚭', text: 'Evita el tabaco y modera el consumo de alcohol, ya que agravan los riesgos cardiovasculares.' },
      { icon: '💊', text: 'Tu médico puede valorar el uso de medicamentos para control de peso si los cambios de estilo de vida no son suficientes.' },
      { icon: '🧠', text: 'Considera terapia conductual o apoyo psicológico para modificar hábitos alimenticios arraigados.' },
    ],
  },
  {
    id: 'obese2',
    label: 'Obesidad Grado II',
    min: 35,
    max: 39.99,
    color: '#f87171',
    alertType: 'danger',
    icon: '🚨',
    alertTitle: 'Obesidad Grado II — Atención médica recomendada',
    alertMsg:
      'Tu IMC indica obesidad de segundo grado. El riesgo de complicaciones graves (diabetes, infarto, apnea del sueño) es muy alto. Se requiere atención médica especializada.',
    recommendations: [
      { icon: '🩺', text: 'Consulta urgentemente a un endocrinólogo o especialista en obesidad para un plan de tratamiento integral.' },
      { icon: '💊', text: 'Tu médico evaluará tratamiento farmacológico para la obesidad como parte del plan terapéutico.' },
      { icon: '🏥', text: 'Puede valorarse una interconsulta con cirugía bariátrica según criterios clínicos y comorbilidades.' },
      { icon: '🍽️', text: 'Sigue un plan nutricional estrictamente supervisado por un dietista clínico con experiencia en obesidad.' },
      { icon: '❤️', text: 'Monitorea regularmente tu presión arterial, glucosa, niveles de colesterol y función renal.' },
      { icon: '🧘', text: 'El apoyo psicológico y grupos de apoyo son fundamentales para el cambio conductual a largo plazo.' },
    ],
  },
  {
    id: 'obese3',
    label: 'Obesidad Grado III (Mórbida)',
    min: 40,
    max: Infinity,
    color: '#e11d48',
    alertType: 'danger',
    icon: '🚨',
    alertTitle: 'Obesidad Mórbida — Consulta médica urgente',
    alertMsg:
      'Tu IMC indica obesidad mórbida. Este nivel implica riesgo extremo para la vida. Es indispensable una evaluación médica integral inmediata.',
    recommendations: [
      { icon: '🏥', text: 'Busca atención médica especializada de manera urgente. Un equipo multidisciplinario (médico, nutriólogo, psicólogo) es esencial.' },
      { icon: '⚕️', text: 'La cirugía bariátrica (manga gástrica, bypass gástrico) puede ser la opción más efectiva; discútela con un cirujano especialista.' },
      { icon: '❤️', text: 'Monitorea activamente: presión arterial, glucosa, oxigenación, función renal, cardíaca y hepática.' },
      { icon: '💊', text: 'Sigue rigurosamente el tratamiento farmacológico prescrito por tu médico.' },
      { icon: '🛌', text: 'Evalúa con tu médico la presencia de apnea del sueño u otras complicaciones respiratorias.' },
      { icon: '🧠', text: 'El apoyo psiquiátrico o psicológico es parte fundamental del tratamiento para la obesidad grave.' },
    ],
  },
];

/* ─── Tabla de IMC ajustado por sexo (referencia) ──────── */
// La OMS usa las mismas categorías para ambos sexos en adultos.
// En menores (2-18 años) se usan percentiles. Aquí se indica la nota.
const PEDIATRIC_NOTE = 'En menores de 18 años el IMC se interpreta por percentiles según edad y sexo. Los valores mostrados son orientativos; consulta con tu pediatra.';

/* ═══════════════════════════════════════
   DOM REFERENCES
════════════════════════════════════════ */
const form            = document.getElementById('imc-form');
const resultCard      = document.getElementById('result-card');
const formCard        = document.querySelector('.form-card');

// Inputs
const unitRadios      = document.querySelectorAll('input[name="unit-system"]');
const sexRadios       = document.querySelectorAll('input[name="sex"]');
const ageInput        = document.getElementById('age');
const weightKgInput   = document.getElementById('weight-kg');
const weightKgSlider  = document.getElementById('weight-kg-slider');
const heightCmInput   = document.getElementById('height-cm');
const heightCmSlider  = document.getElementById('height-cm-slider');
const weightLbInput   = document.getElementById('weight-lb');
const heightFtInput   = document.getElementById('height-ft');
const heightInInput   = document.getElementById('height-in');

// Metric / Imperial field groups
const metricFields    = document.querySelectorAll('.field--metric');
const imperialFields  = document.querySelectorAll('.field--imperial');

// Result elements
const alertBanner     = document.getElementById('alert-banner');
const alertIcon       = document.getElementById('alert-icon');
const alertTitle      = document.getElementById('alert-title');
const alertMsg        = document.getElementById('alert-msg');
const imcNumber       = document.getElementById('imc-number');
const imcCategory     = document.getElementById('imc-category');
const imcDetails      = document.getElementById('imc-details');
const imcRingFill     = document.getElementById('imc-ring-fill');
const scaleMarker     = document.getElementById('scale-marker');
const recList         = document.getElementById('recommendations-list');

// Buttons
const btnReset        = document.getElementById('btn-reset');
const btnRecalculate  = document.getElementById('btn-recalculate');

/* ═══════════════════════════════════════
   UNIT SYSTEM TOGGLE
════════════════════════════════════════ */
unitRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    const isMetric = radio.value === 'metric';
    metricFields.forEach(f => f.classList.toggle('hidden', !isMetric));
    imperialFields.forEach(f => f.classList.toggle('hidden', isMetric));
    clearErrors();
  });
});

/* ─── Sync sliders ↔ number inputs ─────────────────────── */
weightKgSlider.addEventListener('input', () => {
  weightKgInput.value = weightKgSlider.value;
});
weightKgInput.addEventListener('input', () => {
  const v = parseFloat(weightKgInput.value);
  if (!isNaN(v) && v >= 20 && v <= 200) weightKgSlider.value = v;
});

heightCmSlider.addEventListener('input', () => {
  heightCmInput.value = heightCmSlider.value;
});
heightCmInput.addEventListener('input', () => {
  const v = parseFloat(heightCmInput.value);
  if (!isNaN(v) && v >= 100 && v <= 220) heightCmSlider.value = v;
});

/* ═══════════════════════════════════════
   VALIDATION
════════════════════════════════════════ */
function showError(inputId, message) {
  const errorEl = document.getElementById(`${inputId}-error`);
  const inputEl = document.getElementById(inputId);
  if (errorEl) errorEl.textContent = message;
  if (inputEl) inputEl.classList.add('error');
}

function clearError(inputId) {
  const errorEl = document.getElementById(`${inputId}-error`);
  const inputEl = document.getElementById(inputId);
  if (errorEl) errorEl.textContent = '';
  if (inputEl) inputEl.classList.remove('error');
}

function clearErrors() {
  ['age', 'weight-kg', 'weight-lb', 'height-cm', 'height-imp', 'sex'].forEach(id => {
    const errorEl = document.getElementById(`${id}-error`);
    if (errorEl) errorEl.textContent = '';
  });
  document.querySelectorAll('.field__input.error').forEach(el => el.classList.remove('error'));
}

function getSelectedSex() {
  const checked = document.querySelector('input[name="sex"]:checked');
  return checked ? checked.value : null;
}

function getSelectedUnit() {
  const checked = document.querySelector('input[name="unit-system"]:checked');
  return checked ? checked.value : 'metric';
}

function validate() {
  let valid = true;
  clearErrors();

  // Sex
  if (!getSelectedSex()) {
    document.getElementById('sex-error').textContent = 'Por favor selecciona tu sexo biológico.';
    valid = false;
  }

  // Age
  const age = parseInt(ageInput.value, 10);
  if (!ageInput.value || isNaN(age) || age < 2 || age > 120) {
    showError('age', 'Ingresa una edad válida entre 2 y 120 años.');
    valid = false;
  }

  const unit = getSelectedUnit();

  if (unit === 'metric') {
    // Weight kg
    const wkg = parseFloat(weightKgInput.value);
    if (!weightKgInput.value || isNaN(wkg) || wkg < 1 || wkg > 500) {
      showError('weight-kg', 'Ingresa un peso válido entre 1 y 500 kg.');
      valid = false;
    }
    // Height cm
    const hcm = parseFloat(heightCmInput.value);
    if (!heightCmInput.value || isNaN(hcm) || hcm < 50 || hcm > 272) {
      showError('height-cm', 'Ingresa una altura válida entre 50 y 272 cm.');
      valid = false;
    }
  } else {
    // Weight lb
    const wlb = parseFloat(weightLbInput.value);
    if (!weightLbInput.value || isNaN(wlb) || wlb < 2 || wlb > 1100) {
      showError('weight-lb', 'Ingresa un peso válido.');
      valid = false;
    }
    // Height ft+in
    const ft = parseInt(heightFtInput.value, 10);
    const inVal = parseInt(heightInInput.value, 10);
    if (!heightFtInput.value || isNaN(ft) || ft < 1 || ft > 9) {
      document.getElementById('height-imp-error').textContent = 'Ingresa una altura válida (pies entre 1-9).';
      valid = false;
    } else if (heightInInput.value !== '' && (isNaN(inVal) || inVal < 0 || inVal > 11)) {
      document.getElementById('height-imp-error').textContent = 'Las pulgadas deben estar entre 0 y 11.';
      valid = false;
    }
  }

  return valid;
}

/* ═══════════════════════════════════════
   IMC CALCULATION
════════════════════════════════════════ */
function calculateIMC() {
  const unit = getSelectedUnit();
  let weightKg, heightM;

  if (unit === 'metric') {
    weightKg = parseFloat(weightKgInput.value);
    heightM  = parseFloat(heightCmInput.value) / 100;
  } else {
    const lb = parseFloat(weightLbInput.value);
    const ft = parseInt(heightFtInput.value, 10);
    const inVal = heightInInput.value !== '' ? parseInt(heightInInput.value, 10) : 0;
    weightKg = lb * 0.453592;
    const totalInches = ft * 12 + inVal;
    heightM  = totalInches * 0.0254;
  }

  if (heightM <= 0) return null;
  return weightKg / (heightM * heightM);
}

function getCategory(imc) {
  return IMC_CATEGORIES.find(c => imc >= c.min && imc <= c.max) || IMC_CATEGORIES[0];
}

/* ─── Ideal weight range (using normal BMI: 18.5–24.9) ─── */
function idealWeightRange(heightM) {
  const min = (18.5 * heightM * heightM).toFixed(1);
  const max = (24.9 * heightM * heightM).toFixed(1);
  return { min, max };
}

/* ─── Scale marker position (0% – 100% over 10–50 range) ── */
function imcToScalePercent(imc) {
  // Scale from 10 to 50 mapped to 0% to 100%
  const clamped = Math.max(10, Math.min(50, imc));
  return ((clamped - 10) / 40) * 100;
}

/* ─── Ring animation (0–100 based on BMI 10–50) ─────────── */
function imcToRingOffset(imc) {
  const circumference = 2 * Math.PI * 50; // ≈ 314
  const pct = Math.min((imc - 10) / 40, 1);
  return circumference * (1 - pct);
}

/* ═══════════════════════════════════════
   RENDER RESULT
════════════════════════════════════════ */
function renderResult(imc) {
  const cat   = getCategory(imc);
  const age   = parseInt(ageInput.value, 10);
  const unit  = getSelectedUnit();

  // ── IMC number & ring
  imcNumber.textContent = imc.toFixed(1);
  imcNumber.style.color = cat.color;
  imcRingFill.style.stroke = cat.color;

  // Animate ring after a tick
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      imcRingFill.style.strokeDashoffset = imcToRingOffset(imc);
    });
  });

  // ── Category
  imcCategory.textContent  = cat.label;
  imcCategory.style.color  = cat.color;

  // ── Extra details
  let heightM;
  if (unit === 'metric') {
    heightM = parseFloat(heightCmInput.value) / 100;
  } else {
    const ft = parseInt(heightFtInput.value, 10);
    const inVal = heightInInput.value !== '' ? parseInt(heightInInput.value, 10) : 0;
    heightM = (ft * 12 + inVal) * 0.0254;
  }

  const { min: wMin, max: wMax } = idealWeightRange(heightM);
  imcDetails.innerHTML = `
    <span class="imc-detail-item">Peso ideal para tu altura: <strong style="color:var(--clr-normal); margin-left:4px">${wMin} – ${wMax} kg</strong></span>
    ${age < 18 ? `<span class="imc-detail-item" style="color:#facc15">⚠️ ${PEDIATRIC_NOTE}</span>` : ''}
  `;

  // ── Alert banner
  alertBanner.className  = `alert-banner alert-banner--${cat.alertType}`;
  alertIcon.textContent  = cat.icon;
  alertTitle.textContent = cat.alertTitle;
  alertMsg.textContent   = cat.alertMsg;

  // ── Scale marker
  const pct = imcToScalePercent(imc);
  scaleMarker.style.left = `${pct}%`;

  // ── Recommendations
  recList.innerHTML = cat.recommendations
    .map((r, i) => `
      <li style="--i:${i}">
        <span class="rec-icon" aria-hidden="true">${r.icon}</span>
        <span>${r.text}</span>
      </li>
    `)
    .join('');
}

/* ═══════════════════════════════════════
   FORM SUBMIT
════════════════════════════════════════ */
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;

  const imc = calculateIMC();
  if (imc === null || isNaN(imc)) {
    alert('Error en el cálculo. Por favor revisa los datos ingresados.');
    return;
  }

  // Reset ring before animation
  imcRingFill.style.strokeDashoffset = '314';

  renderResult(imc);

  // Show result, hide form
  formCard.classList.add('hidden');
  resultCard.classList.remove('hidden');

  // Smooth scroll to result
  resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ═══════════════════════════════════════
   RESET / RECALCULATE
════════════════════════════════════════ */
btnReset.addEventListener('click', () => {
  clearErrors();
  weightKgSlider.value = 70;
  heightCmSlider.value = 170;
  imcRingFill.style.strokeDashoffset = '314';
});

btnRecalculate.addEventListener('click', () => {
  resultCard.classList.add('hidden');
  formCard.classList.remove('hidden');
  formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ─── Live validation on blur ───────────────────────────── */
[ageInput, weightKgInput, heightCmInput, weightLbInput, heightFtInput, heightInInput].forEach(input => {
  if (!input) return;
  input.addEventListener('blur', () => {
    // Clear individual error on blur once user has touched the field
    const id = input.id;
    clearError(id);
  });
});
