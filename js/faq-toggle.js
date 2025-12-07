document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;

    // Toggle open class
    item.classList.toggle('open');

    // Update aria-expanded for accessibility
    const expanded = question.getAttribute('aria-expanded') === 'true';
    question.setAttribute('aria-expanded', !expanded);
  });
});
