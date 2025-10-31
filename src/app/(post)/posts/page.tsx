'use client';

import { ChangeEvent, useEffect, useRef, useState } from 'react';

import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import EditorText from '@/components/editor-text';
import EditorTextToolbar from '@/components/editor-text/editor-text-toolbar';
import useEditorTextData from '@/components/editor-text/use-data';
import api from '@/lib/api';
import useForm from '@/lib/hooks/use-form';
import { schema } from '@/lib/validator';

const Posts = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [topics, setTopics] = useState<{ label: string; value: string }[]>([]);
  const [file, setFile] = useState<{ src: string; file: File | undefined }>({
    src: '',
    file: undefined
  });
  const router = useRouter();

  const { register, handleSubmit } = useForm('article', {
    title: schema.string(),
    topic_id: schema.string(),
    description: schema.string(),
    content: schema.string()
  });

  const onSubmit = () =>
    handleSubmit(async (values) => {
      const resp = await api.postRequest().createArticle(
        {
          topic_id: values.topic_id,
          title: values.title,
          description: values.description,
          content: {
            html: values.content
          },
          type: 'article',
          is_published: true
        },
        file.file
      );
      if (resp.status) {
        toast.success('Success create Article');
        router.replace('/');
        router.refresh();
      }
    });

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imgSrc = reader.result as string;
      setFile({ src: imgSrc, file });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  useEffect(() => {
    const getTopics = async () => {
      const resp = await api.topicRequest().getTopics();
      if (resp.status && resp.data?.length) {
        const formatedTopic = resp.data.map((v) => ({
          label: v.name,
          value: v.id
        }));
        setTopics(formatedTopic);
      }
    };

    getTopics();
  }, []);

  const { quillRef, ...rest } = useEditorTextData();

  return (
    <div className="min-h-svh px-4 md:px-24 lg:px-40 xl:px-60 pt-4">
      <EditorTextToolbar {...rest} quill={quillRef.current} />
      <EditorText {...rest} quill={quillRef.current} />
    </div>
  );
};

export default Posts;
