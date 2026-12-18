
export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card) => {
    card.classList.add('cards-item');

    const cells = [...card.children];

    if (cells[0]) {
      cells[0].classList.add('cards-image');
    }

    if (cells[1]) {
      cells[1].classList.add('cards-content');

      const title = cells[1].querySelector('p');

      if (title) {
        title.classList.add('cards-title');
      }
    }
  });
}
