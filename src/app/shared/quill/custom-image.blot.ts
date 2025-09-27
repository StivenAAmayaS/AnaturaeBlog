import Quill from "quill";
import { EmbedBlot } from 'parchment';


const BlockEmbed = Quill.import('blots/block/embed');

export class CustomImageBlot extends EmbedBlot {
  static override blotName = 'customImage';
  static override tagName = 'div';
  static override className = 'image-block';

  static override create(value: string) {
    const node = super.create() as HTMLElement;
    node.classList.add(CustomImageBlot.className);

    const img = document.createElement('img');
    img.setAttribute('src', value);
    img.setAttribute('alt', 'Imagen insertada');
    img.style.maxWidth = '100%';
    img.style.height = 'auto';

    node.appendChild(img);
    return node;
  }

  static override value(node: HTMLElement) {
    const img = node.querySelector('img');
    return img?.getAttribute('src') || '';
  }
}
