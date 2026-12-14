import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const picture = block.querySelector('picture');
  const heading = block.querySelector('h1') || block.querySelector('h2, h3, h4, h5, h6');
  const links = [...block.querySelectorAll('a[href]')];

  const content = document.createElement('div');
  content.className = 'banner-content';

  const texts = [...block.querySelectorAll('p, h1, h2, h3, h4, h5, h6')]
    .filter((el) => el !== heading && !el.querySelector('picture, a[href]')
      && !el.closest('a') && el.textContent.trim());
  const isBefore = (el) => heading
    && (el.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING);

  const toParagraph = (el, className) => {
    const p = document.createElement('p');
    p.className = className;
    p.textContent = el.textContent.trim();
    return p;
  };

  texts.filter(isBefore).forEach((el) => content.append(toParagraph(el, 'banner-tagline')));
  if (heading) content.append(heading);
  texts.filter((el) => !isBefore(el))
    .forEach((el) => content.append(toParagraph(el, 'banner-description')));

  if (links.length) {
    const cta = document.createElement('p');
    cta.className = 'banner-cta';
    links.forEach((a, i) => {
      a.className = i === 0 ? 'banner-button primary' : 'banner-button secondary';
      a.removeAttribute('title');
      cta.append(a);
    });
    content.append(cta);
  }

  const img = picture && picture.querySelector('img');
  block.replaceChildren(content);

  if (img) {
    const media = document.createElement('div');
    media.className = 'banner-image';
    media.append(createOptimizedPicture(img.src, img.alt, true, [
      { media: '(min-width: 900px)', width: '1000' },
      { width: '700' },
    ]));
    block.append(media);
  } else {
    block.classList.add('no-image');
  }
}
