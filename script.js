<script>
  function setupProductCounter(addToCartBtnId, counterContainerId, decrementBtnId, incrementBtnId, countDisplayId) {
    const addToCartBtn = document.getElementById(addToCartBtnId);
    const counterContainer = document.getElementById(counterContainerId);
    const decrementBtn = document.getElementById(decrementBtnId);
    const incrementBtn = document.getElementById(incrementBtnId);
    const countDisplay = document.getElementById(countDisplayId);

    let count = 1;

    // On clicking "Add to Cart"
    addToCartBtn.addEventListener('click', () => {
      addToCartBtn.style.display = 'none';
      counterContainer.style.display = 'flex';
      count = 1;
      countDisplay.textContent = count;
      updateDecrementButton();
    });

    // Decrement button logic
    decrementBtn.addEventListener('click', () => {
      if (count > 1) {
        count--;
        countDisplay.textContent = count;
        updateDecrementButton();
      } else if (count === 1) {
        // Hide counter, show Add to Cart button
        counterContainer.style.display = 'none';
        addToCartBtn.style.display = 'inline-block';
        count = 0;  // Reset count
      }
    });

    // Increment button logic
    incrementBtn.addEventListener('click', () => {
      count++;
      countDisplay.textContent = count;
      updateDecrementButton();
    });

    function updateDecrementButton() {
      decrementBtn.disabled = false; // Always enable decrement for user to remove
    }
  }

  // Setup counters for each product
  setupProductCounter('addToCartBtnEspresso', 'counterContainerEspresso', 'decrementBtnEspresso', 'incrementBtnEspresso', 'countDisplayEspresso');
  // Repeat for other products...
</script>
