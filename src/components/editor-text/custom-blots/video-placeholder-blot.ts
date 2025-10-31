import Quill from 'quill';
import Embed from 'quill/blots/embed';

const BlockEmbed = Quill.import('blots/block/embed') as typeof Embed;

// export class VideoPlaceholderBlot extends BlockEmbed {
//   static blotName = 'video-placeholder';
//   static tagName = 'figure';
//
//   private static listenersMap = new WeakMap<Node, (() => void)[]>();
//
//   static create(value: {
//     id: string;
//     fileName: string | null;
//     fileSize: string | null;
//     caption?: string;
//     url?: string;
//   }) {
//     const node = super.create() as HTMLElement;
//
//     const videoIcon = document.createElement('div');
//     videoIcon.className = 'flex flex-col justify-center items-center gap-2 mt-18';
//     videoIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-play-icon lucide-file-play text-[#9DB88F]"><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z"/></svg>`;
//     if (value.fileName && value.fileSize) {
//       const videoName = document.createElement('span');
//       videoName.contentEditable = 'false';
//       videoName.className = 'text-[#636465] font-bold text-sm';
//       videoName.innerText = value.fileName;
//       const videoSize = document.createElement('span');
//       videoSize.contentEditable = 'false';
//       videoSize.className = 'text-neutral-400 text-sm';
//       videoSize.innerText = `${(parseInt(value.fileSize, 10) / (1024 * 1024)).toFixed(2)} MB`;
//       videoIcon.appendChild(videoName);
//       videoIcon.appendChild(videoSize);
//     }
//
//     const span = document.createElement('span');
//     span.contentEditable = 'false';
//     span.className = 'progress-text text-[#636465] text-xs';
//     span.innerText = 'Uploading video...';
//
//     const bar = document.createElement('div');
//     bar.className = 'progress-bar bg-[#57677A] h-[6px]';
//     bar.style.width = '0%';
//     bar.style.transition = 'width 0.2s linear';
//
//     const barWrapper = document.createElement('div');
//     barWrapper.className = 'h-[6px] max-w-[400px] w-full rounded-full overflow-hidden bg-[#E1E4E6]';
//     barWrapper.appendChild(bar);
//
//     const uploadWrapper = document.createElement('div');
//     uploadWrapper.className = 'flex flex-col justify-center items-center gap-3 w-full';
//     uploadWrapper.appendChild(span);
//     uploadWrapper.appendChild(barWrapper);
//
//     const container = document.createElement('div');
//     container.className =
//       'video-placeholder border-1 border-dashed border-neutral-400 px-10 py-10 bg-[#F7FAFD] rounded flex flex-col justify-center items-center gap-18';
//     container.appendChild(videoIcon);
//     container.appendChild(uploadWrapper);
//
//     const caption = document.createElement('figcaption');
//     caption.className = 'video-caption mt-4';
//     caption.contentEditable = 'false';
//     const textArea = document.createElement('textarea');
//     textArea.placeholder = 'Add a caption (optional)';
//     textArea.setAttribute(
//       'class',
//       'text-center w-full focus:outline-none focus:ring-0 focus:border-none w-full text-sm dark:placeholder-zinc-400 dark:text-white resize-none'
//     );
//     if (value.caption) textArea.value = value.caption;
//     caption.appendChild(textArea);
//
//     node.setAttribute('data-upload-id', value.id);
//     node.appendChild(container);
//     node.appendChild(caption);
//
//     const stopKeyHandler = (e: KeyboardEvent) => e.stopPropagation();
//     textArea.addEventListener('keydown', stopKeyHandler);
//
//     this.listenersMap.set(node, [() => textArea.removeEventListener('keydown', stopKeyHandler)]);
//
//     return node;
//   }
//
//   detach() {
//     if ((this.domNode as Node & { _reactRoot: Root })._reactRoot) {
//       (this.domNode as Node & { _reactRoot: Root })._reactRoot.unmount();
//       // @ts-ignore
//       delete (this.domNode as Node & { _reactRoot: Root })._reactRoot;
//     }
//     const cleanups = VideoPlaceholderBlot.listenersMap.get(this.domNode);
//     if (cleanups) cleanups.forEach((fn) => fn());
//     VideoPlaceholderBlot.listenersMap.delete(this.domNode);
//     super.detach();
//   }
//
//   static value(node: HTMLElement) {
//     return {
//       id: node.getAttribute('data-upload-id'),
//       fileName: node.getAttribute('fileName'),
//       fileSize: node.getAttribute('fileSize')
//     };
//   }
// }
//
// export const updateVideoProgress = (quill: Quill, uploadId: string, percent: number, time: number, url?: string) => {
//   const [blot] = quill.scroll.descendants(VideoPlaceholderBlot);
//   if (!blot) return;
//   const node = blot.domNode as HTMLElement;
//   if (node.getAttribute('data-upload-id') !== uploadId) return;
//
//   const bar = node.querySelector('.progress-bar') as HTMLDivElement;
//   if (bar) {
//     bar.style.width = `${percent}%`;
//   }
//
//   const text = node.querySelector('.progress-text') as HTMLDivElement;
//   if (text) {
//     if (time < 60) {
//       text.innerText = 'Uploading video... Less than 1 minute left';
//     } else {
//       text.innerText = `Uploading video... Done in ${time / 60} minute left`;
//     }
//   }
//
//   if (percent === 100) {
//     const placeholder = node.querySelector('.video-placeholder') as HTMLDivElement;
//     placeholder?.remove();
//
//     const videoEl = document.createElement('video');
//     videoEl.src = url || '';
//     videoEl.className = 'max-h-[300px]';
//     videoEl.controls = true;
//     videoEl.className = 'max-w-full rounded-lg';
//
//     const caption = node.querySelector('.video-caption');
//     if (caption) {
//       node.insertBefore(videoEl, caption);
//     } else {
//       node.appendChild(videoEl);
//     }
//   }
// };

export class VideoPlaceholderBlot extends BlockEmbed {
  static blotName = 'video-placeholder';
  static tagName = 'figure';

  static create(value: { id: string }) {
    const node = super.create() as HTMLElement;
    node.setAttribute('data-id', value.id);
    node.setAttribute('contenteditable', 'false');

    const container = document.createElement('div');
    container.classList.add('video-embed-container', 'hover:cursor-default');
    node.appendChild(container);

    return node;
  }

  detach() {
    // if ((this.domNode as Node & { _reactRoot: Root })._reactRoot) {
    //   (this.domNode as Node & { _reactRoot: Root })._reactRoot.unmount();
    //   // @ts-ignore
    //   delete (this.domNode as Node & { _reactRoot: Root })._reactRoot;
    // }
    // const editor = document.querySelector('.ql-editor');
    // if (editor) editor.classList.add('ql-blank');
  }

  static value(node: HTMLElement) {
    return { id: node.getAttribute('data-id') };
  }
}

Quill.register(VideoPlaceholderBlot);
