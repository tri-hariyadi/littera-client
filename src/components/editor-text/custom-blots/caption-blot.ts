import Quill from 'quill';
import Embed from 'quill/blots/embed';

const BlockEmbed = Quill.import('blots/block/embed') as typeof Embed;

class CaptionBlot extends BlockEmbed {
  static blotName = 'caption';
  static tagName = 'figcaption';

  static create() {
    const node = super.create() as HTMLElement;

    return node;
  }
}
