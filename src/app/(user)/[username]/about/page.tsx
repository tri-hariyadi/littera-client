'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import Button from '@/components/button';
import Editor from '@/components/editor';
import api from '@/lib/api';
import useForm from '@/lib/hooks/use-form';
import { schema } from '@/lib/validator';

import { useUser } from '../context';

const About = () => {
  const user = useUser();
  const [showAboutEditor, setShowAboutEditor] = useState(false);

  const router = useRouter();
  const { register, handleSubmit } = useForm('article', {
    about: schema.string()
  });

  const onSubmit = () =>
    handleSubmit(async (values) => {
      console.log('VALUES', values);
      const resp = await api.userRequest().updateAbout({
        about: JSON.stringify({
          html: values.about
        })
      });
      await api.userRequest().revalidateProfile();

      if (resp.status) {
        toast.success('Success update about info');
        router.refresh();
      }
    });

  if (showAboutEditor) {
    return (
      <div>
        <Editor {...register('about')} onSubmit={onSubmit} />
      </div>
    );
  }

  if (!user?.about) {
    return (
      <>
        <div className="px-16 py-10 bg-[#F6F5F5] flex flex-col items-center rounded-xl dark:bg-dark-secondary dark:border-1 dark:border-zinc-700 dark:*:text-white">
          <h2 className="font-bold text-lg mb-4">Ceritakan tentang diri Anda kepada dunia</h2>
          <p className="text-justify text-sm">
            Berbagi lah lebih banyak tentang diri Anda: riwayat hidup, pengalaman kerja, prestasi, minat, impian, dan
            banyak lagi. Anda bahkan dapat menambahkan gambar dan menggunakan teks kaya untuk mempersonalisasi biodata
            Anda.
          </p>
          <Button className="mt-4" onClick={() => setShowAboutEditor(true)}>
            Mulai Sekarang
          </Button>
        </div>
      </>
    );
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: JSON.parse(JSON.parse(user?.about || '{html: <div />}')).html }}></div>
  );
};

export default About;
