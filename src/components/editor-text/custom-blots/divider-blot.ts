import Quill from 'quill';
import Embed from 'quill/blots/embed';

const BlockEmbed = Quill.import('blots/block/embed') as typeof Embed;

class DividerBlot extends BlockEmbed {
  static blotName = 'divider';
  static tagName = 'div';

  private static listenersMap = new WeakMap<Node, (() => void)[]>();

  static create() {
    const node = super.create();

    (node as Element).className = 'relative';

    const hr = document.createElement('hr');
    hr.className = 'w-full border-0 border-t-1 border-neutral-300';

    const button = document.createElement('button');
    button.className =
      'p-2 text-white rounded-full bg-black/40 -translate-y-1/2 hover:bg-black/70 hover:cursor-pointer';
    button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;

    const wrapper = document.createElement('div');
    wrapper.className = 'flex justify-end items-center w-full opacity-0 hover:opacity-100';
    wrapper.appendChild(button);

    node.appendChild(hr);
    node.appendChild(wrapper);

    const deleteHandler = () => (node as Element).remove();
    button.addEventListener('click', deleteHandler);

    this.listenersMap.set(node, [() => button.removeEventListener('click', deleteHandler)]);

    return node;
  }

  static value(node: HTMLElement) {
    return {
      alt: node.getAttribute('alt'),
      src: node.getAttribute('src')
    };
  }

  detach() {
    const cleanups = DividerBlot.listenersMap.get(this.domNode);
    if (cleanups) cleanups.forEach((fn) => fn());
    DividerBlot.listenersMap.delete(this.domNode);
    super.detach();
  }
}

Quill.register(DividerBlot);

export default DividerBlot;
