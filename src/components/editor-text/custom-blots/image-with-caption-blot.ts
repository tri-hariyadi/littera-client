import Quill from 'quill';
import Embed from 'quill/blots/embed';

const BlockEmbed = Quill.import('blots/block/embed') as typeof Embed;

class ImagePlaceholder extends BlockEmbed {
  static blotName = 'imagePlaceholder';
  static tagName = 'div';

  static create(value: string) {
    const node = super.create();

    (node as Element).className = 'overflow-hidden relative';

    const img = document.createElement('img');
    img.setAttribute('src', value);
    img.className = 'max-w-full blur-sm rounded-sm';

    const spinner = document.createElement('div');
    spinner.className = `
      w-[60px] aspect-square grid animate-l26
      [--mask:conic-gradient(from_15deg,#0000,#000)]
      [-webkit-mask:var(--mask)]
      [mask:var(--mask)]
      [background:radial-gradient(closest-side_at_50%_12.5%,#f03355_96%,#0000)_50%_0/20%_80%_repeat-y,radial-gradient(closest-side_at_12.5%_50%,#f03355_96%,#0000)_0_50%/80%_20%_repeat-x]
      relative
      before:content-[''] before:absolute before:inset-0
      before:[background:radial-gradient(closest-side_at_50%_12.5%,#f03355_96%,#0000)_50%_0/20%_80%_repeat-y,radial-gradient(closest-side_at_12.5%_50%,#f03355_96%,#0000)_0_50%/80%_20%_repeat-x]
      before:[transform:rotate(30deg)]
      after:content-[''] after:absolute after:inset-0
      after:[background:radial-gradient(closest-side_at_50%_12.5%,#f03355_96%,#0000)_50%_0/20%_80%_repeat-y,radial-gradient(closest-side_at_12.5%_50%,#f03355_96%,#0000)_0_50%/80%_20%_repeat-x]
      after:[transform:rotate(60deg)]`;
    const spinnerWrapper = document.createElement('div');
    spinnerWrapper.className = 'absolute -translate-x-1/2 left-1/2 -translate-y-1/2 top-1/2';
    spinnerWrapper.appendChild(spinner);

    node.appendChild(img);
    node.appendChild(spinnerWrapper);

    return node;
  }

  static value(node: HTMLElement) {
    return node.getAttribute('src');
  }
}

class ImageWithCaptionBlot extends BlockEmbed {
  static blotName = 'imageWithCaption';
  static tagName = 'figure';

  // WeakMap for track listener per node
  private static listenersMap = new WeakMap<Node, (() => void)[]>();

  static create(value: { src: string; caption?: string }) {
    const node = super.create();

    // image
    const img = document.createElement('img');
    img.setAttribute('src', value.src);
    img.classList.add('max-w-full');

    // caption
    const caption = document.createElement('textarea');
    caption.placeholder = 'Add a caption (optional)';
    caption.setAttribute(
      'class',
      'text-center w-full mt-4 focus:outline-none focus:ring-0 focus:border-none w-full text-sm dark:placeholder-zinc-400 dark:text-white resize-none'
    );
    if (value.caption) caption.value = value.caption;

    // overlay delete
    const overlay = document.createElement('div');
    overlay.className =
      'absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity hover:opacity-100 hover:cursor-default';

    const delBtn = document.createElement('button');
    delBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
    delBtn.className =
      'p-2.5 text-white rounded-full border-1 border-white hover:bg-red-600 hover:cursor-pointer hover:border-0';
    overlay.appendChild(delBtn);

    const imgWrapper = document.createElement('div');
    imgWrapper.classList.add('relative');
    imgWrapper.appendChild(overlay);
    imgWrapper.appendChild(img);

    // wrapper styling
    node.appendChild(imgWrapper);
    node.appendChild(caption);

    const deleteHandler = () => (node as Element).remove();
    delBtn.addEventListener('click', deleteHandler);

    const stopKeyHandler = (e: KeyboardEvent) => e.stopPropagation();
    caption.addEventListener('keydown', stopKeyHandler);

    this.listenersMap.set(node, [
      () => delBtn.removeEventListener('click', deleteHandler),
      () => caption.removeEventListener('keydown', stopKeyHandler)
    ]);

    return node;
  }

  // lifecycle for cleanup
  detach() {
    const cleanups = ImageWithCaptionBlot.listenersMap.get(this.domNode);
    if (cleanups) cleanups.forEach((fn) => fn());
    ImageWithCaptionBlot.listenersMap.delete(this.domNode);
    super.detach();
  }

  static value(node: HTMLElement) {
    return {
      alt: node.getAttribute('alt'),
      src: node.getAttribute('src')
    };
  }
}

Quill.register(ImagePlaceholder);
Quill.register(ImageWithCaptionBlot);
