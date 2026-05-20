const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

const heroBg = document.getElementById('heroBg');

window.addEventListener('scroll', () => {
  if (!heroBg) return;
  const y = window.scrollY;
  heroBg.style.transform = `translateY(${y * 0.24}px) scale(1.06)`;
});

const budgetSlider = document.getElementById('budgetSlider');
const budgetValue = document.getElementById('budgetValue');

if (budgetSlider && budgetValue) {
  budgetSlider.addEventListener('input', () => {
    budgetValue.textContent = budgetSlider.value;
  });
}

const mainPhoto = document.getElementById('mainPhoto');

document.querySelectorAll('.thumb').forEach(btn => {
  btn.addEventListener('click', () => {
    mainPhoto.src = btn.dataset.img;

    document.querySelectorAll('.thumb').forEach(t => {
      t.classList.remove('border-gold');
      t.classList.add('border-transparent');
    });

    btn.classList.add('border-gold');
    btn.classList.remove('border-transparent');
  });
});

const plotModal = document.getElementById('plotModal');
const closeModal = document.getElementById('closeModal');
const modalPlot = document.getElementById('modalPlot');
const modalSize = document.getElementById('modalSize');
const modalPrice = document.getElementById('modalPrice');

document.querySelectorAll('.plot.available').forEach(plot => {
  plot.addEventListener('click', () => {
    modalPlot.textContent = plot.dataset.plot;
    modalSize.textContent = plot.dataset.size;
    modalPrice.textContent = 'LKR ' + Number(plot.dataset.price).toLocaleString();
    plotModal.classList.add('show');
  });
});

if (closeModal) {
  closeModal.addEventListener('click', () => {
    plotModal.classList.remove('show');
  });
}

if (plotModal) {
  plotModal.addEventListener('click', e => {
    if (e.target === plotModal) {
      plotModal.classList.remove('show');
    }
  });
}

const calcBtn = document.getElementById('calcBtn');
const monthlyOutput = document.getElementById('monthlyOutput');

if (calcBtn) {
  calcBtn.addEventListener('click', () => {
    const price = Number(document.getElementById('landPrice').value || 0);
    const down = Number(document.getElementById('downPayment').value || 0);
    const months = Number(document.getElementById('months').value || 1);

    const monthly = Math.max(0, (price - down) / months);
    monthlyOutput.textContent = 'LKR ' + Math.round(monthly).toLocaleString();
  });
}

document.querySelectorAll('.pin').forEach(pin => {
  pin.addEventListener('click', () => {
    document.querySelectorAll('.pin').forEach(p => p.classList.remove('active'));
    pin.classList.add('active');
  });
});

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('active');
  });
});
