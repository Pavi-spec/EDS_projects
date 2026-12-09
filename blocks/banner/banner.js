
export default function decorate(block) {
  const rows = [...block.children];

  rows[0]?.classList.add('banner-title');
  rows[1]?.classList.add('banner-description');
  rows[2]?.classList.add('banner-image');
  rows[3]?.classList.add('banner-action');
}
