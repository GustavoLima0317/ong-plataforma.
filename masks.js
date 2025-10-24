// masks.js - Máscaras e validações nativas + UX
function onlyDigits(s){ return s.replace(/\D/g,''); }

function maskCPF(value){
  const v = onlyDigits(value).slice(0,11);
  let out = '';
  if (v.length <= 3) out = v;
  else if (v.length <= 6) out = v.slice(0,3) + '.' + v.slice(3);
  else if (v.length <= 9) out = v.slice(0,3) + '.' + v.slice(3,6) + '.' + v.slice(6);
  else out = v.slice(0,3) + '.' + v.slice(3,6) + '.' + v.slice(6,9) + '-' + v.slice(9,11);
  return out;
}
function maskCEP(value){
  const v = onlyDigits(value).slice(0,8);
  if (v.length <= 5) return v;
  return v.slice(0,5) + '-' + v.slice(5);
}
function maskPhone(value){
  const v = onlyDigits(value).slice(0,11);
  if (v.length <= 2) return '(' + v;
  if (v.length <= 7) return '(' + v.slice(0,2) + ') ' + v.slice(2);
  if (v.length <= 11) return '(' + v.slice(0,2) + ') ' + v.slice(2,7) + '-' + v.slice(7);
  return value;
}
function applyMask(el, type){
  el.addEventListener('input', () => {
    const pos = el.selectionStart;
    const prev = el.value;
    if (type === 'cpf') el.value = maskCPF(el.value);
    else if (type === 'cep') el.value = maskCEP(el.value);
    else if (type === 'phone') el.value = maskPhone(el.value);
    // Try to keep caret near end for simplicity
    if (document.activeElement === el) el.setSelectionRange(el.value.length, el.value.length);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-mask="cpf"]').forEach(el => applyMask(el, 'cpf'));
  document.querySelectorAll('[data-mask="cep"]').forEach(el => applyMask(el, 'cep'));
  document.querySelectorAll('[data-mask="phone"]').forEach(el => applyMask(el, 'phone'));

  // Simple invalid/valid UI feedback using native validity
  document.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('invalid', (e) => {
      e.target.classList.add('invalid');
    });
    el.addEventListener('input', (e) => {
      if (e.target.checkValidity()) e.target.classList.remove('invalid');
    });
  });
});