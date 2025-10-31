import { ChangeEvent, JSX, useRef } from 'react';

export interface FileUploadProps {
  readerOnload?: (imgSrc: string, file: File | undefined) => void;
  children?: (handleImageUpload: () => void) => JSX.Element;
  accept?: string;
}

const FileUpload = ({ children, readerOnload, accept = 'image/*' }: FileUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imgSrc = reader.result as string;
      readerOnload?.(imgSrc, file);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <>
      {children ? children(handleImageUpload) : <button onClick={handleImageUpload}>Upload Image</button>}
      <input ref={fileInputRef} type="file" accept={accept} className="hidden" onChange={onFileChange} />
    </>
  );
};

export default FileUpload;
