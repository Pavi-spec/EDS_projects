
export default function decorate(block) {
  const rows = [...block.children];

  rows[0]?.classList.add('announcement-heading');
  rows[1]?.classList.add('announcement-description');
}
