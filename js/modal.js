// Reservation Dialog & Toast Notification Module

export function initModal() {
  const dialog = document.getElementById('reservation-dialog');
  const triggers = document.querySelectorAll('.reserve-trigger');
  const closeBtn = document.getElementById('dialog-close');
  const form = document.getElementById('reservation-form');
  
  const toast = document.getElementById('confirmation-toast');
  const toastClose = toast ? toast.querySelector('.toast-close') : null;

  if (!dialog) return;

  // Open modal
  const openModal = () => {
    dialog.showModal();
    // Focus first input
    const firstInput = dialog.querySelector('select, input');
    if (firstInput) firstInput.focus();
    // Prevent document body scrolling
    document.body.style.overflow = 'hidden';
  };

  // Close modal
  const closeModal = () => {
    dialog.close();
    document.body.style.overflow = '';
  };

  // Bind open triggers (header buttons, CTA sections, drawers)
  triggers.forEach(trigger => {
    trigger.addEventListener('click', openModal);
  });

  // Bind close button
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  // Close when clicking outside content (backdrop click)
  dialog.addEventListener('click', (e) => {
    const dialogDimensions = dialog.getBoundingClientRect();
    if (
      e.clientX < dialogDimensions.left ||
      e.clientX > dialogDimensions.right ||
      e.clientY < dialogDimensions.top ||
      e.clientY > dialogDimensions.bottom
    ) {
      closeModal();
    }
  });

  // Ensure body scroll is restored if closed via Esc key
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    form.reset(); // clear values on dismiss
  });

  // Form submission and Toast alert
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Close modal
      closeModal();

      // Show toast confirmation
      if (toast) {
        toast.classList.add('show');
        
        // Auto dismiss after 5 seconds
        const toastTimeout = setTimeout(() => {
          toast.classList.remove('show');
        }, 5000);

        // Allow manual close
        if (toastClose) {
          toastClose.addEventListener('click', () => {
            toast.classList.remove('show');
            clearTimeout(toastTimeout);
          }, { once: true });
        }
      }
    });
  }
}
