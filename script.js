// Portfolio interactive behavior (Archive category filter + Case study simulators)
document.addEventListener('DOMContentLoaded', () => {
  // 1. Archive Category Filter on index.html
  const filterButtons = document.querySelectorAll('.filter-btn');
  const archiveItems = document.querySelectorAll('.archive-item');

  if (filterButtons.length > 0 && archiveItems.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        archiveItems.forEach((item) => {
          const category = item.getAttribute('data-category');
          if (target === 'all' || category === target) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // 2. Branch Capacity Calculator (used on projects/03-branch-productivity.html)
  const calcContainer = document.getElementById('capacity-calculator');
  if (calcContainer) {
    const inputs = calcContainer.querySelectorAll('input[type="range"]');
    const updateCapacity = () => {
      const finTx = Number(document.getElementById('inp-fin').value);
      const nonFinTx = Number(document.getElementById('inp-nonfin').value);
      const auxMin = Number(document.getElementById('inp-aux').value);
      const staffCount = Number(document.getElementById('inp-staff').value);

      document.getElementById('val-fin').textContent = finTx;
      document.getElementById('val-nonfin').textContent = nonFinTx;
      document.getElementById('val-aux').textContent = auxMin + ' min';
      document.getElementById('val-staff').textContent = staffCount;

      // Synthetic benchmark weights: 4.5 min avg financial tx, 9 min non-financial/service, + aux minutes per staff
      const finMinutes = finTx * 4.5;
      const nonFinMinutes = nonFinTx * 9.0;
      const totalAux = auxMin * staffCount;
      const availableMinutes = staffCount * 450;

      const finOnlyPct = Math.round((finMinutes / availableMinutes) * 100);
      const fullPct = Math.round(((finMinutes + nonFinMinutes + totalAux) / availableMinutes) * 100);

      document.getElementById('out-fin-only').textContent = finOnlyPct + '%';
      document.getElementById('out-full-util').textContent = fullPct + '%';

      const statusEl = document.getElementById('out-status');
      if (fullPct > 100) {
        statusEl.textContent = 'Over Capacity (>100% — review staffing/queue)';
        statusEl.style.color = '#b45309';
      } else if (fullPct >= 80) {
        statusEl.textContent = 'Optimal Target Band (≥80% benchmark met)';
        statusEl.style.color = '#0f766e';
      } else {
        statusEl.textContent = 'Under Target (<80% utilization)';
        statusEl.style.color = '#64748b';
      }
    };

    inputs.forEach((inp) => inp.addEventListener('input', updateCapacity));
    updateCapacity();
  }

  // 3. Vendor Billing Recon Demo (used on projects/02-vendor-billing-recon.html)
  const reconBtn = document.getElementById('run-recon-demo');
  if (reconBtn) {
    reconBtn.addEventListener('click', () => {
      const resultBox = document.getElementById('recon-demo-output');
      if (resultBox) {
        resultBox.hidden = false;
        reconBtn.textContent = 'Pipeline Executed (Synthetic Sample Matched)';
        reconBtn.disabled = true;
      }
    });
  }
});
