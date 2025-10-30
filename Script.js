const offerBoxes = document.querySelectorAll('.offer-box');
    const totalEl = document.getElementById('total');

    offerBoxes.forEach(box => {
      box.addEventListener('click', () => {
        offerBoxes.forEach(b => b.classList.remove('active'));
        box.classList.add('active');

        const price = box.getAttribute('data-price');
        totalEl.textContent = parseFloat(price).toFixed(2);

        // Update radio selection
        const radio = box.querySelector('input[type="radio"]');
        radio.checked = true;
      });
    });

    document.getElementById('addToCart').addEventListener('click', () => {
      const selectedBox = document.querySelector('.offer-box.active');
      const price = selectedBox.getAttribute('data-price');
      alert(`✅ Added offer of $${price} to cart!`);
    });