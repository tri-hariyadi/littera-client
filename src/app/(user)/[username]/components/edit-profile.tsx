'use client';

import { ChangeEvent, useRef, useState } from 'react';

import { SquareArrowOutUpRight, SquarePen } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import Button from '@/components/button';
import InputText from '@/components/input-text';
import InputTextArea from '@/components/input-text-area';
import Modal from '@/components/modal';
import { ModalRefObject } from '@/components/modal/types';
import Select from '@/components/select';
import api from '@/lib/api';
import { IApi } from '@/lib/api/types';
import useForm from '@/lib/hooks/use-form';
import { schema, StringSchema } from '@/lib/validator';

const values = [
  {
    label: 'he',
    value: 'he'
  },
  {
    label: 'him',
    value: 'him'
  },
  {
    label: 'she',
    value: 'she'
  },
  {
    label: 'her',
    value: 'her'
  },
  {
    label: 'it',
    value: 'it'
  },
  {
    label: 'them',
    value: 'them'
  },
  {
    label: 'they',
    value: 'they'
  }
];

const EditProfileForm = ({ userProfile, onClose }: { userProfile: IApi['UserProfile']; onClose: () => void }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { register, handleSubmit, setIsLoading, isLoading } = useForm('profile', {
    name: schema.string().max(100),
    pronouns: schema.array<StringSchema>(schema.string()).min(1),
    short_bio: schema.string().label('bio singkat').max(180)
  });
  const [file, setFile] = useState<{ src: string; file: File | undefined }>({
    src: '',
    file: undefined
  });
  const router = useRouter();

  const onSubmit = () =>
    handleSubmit(async (values) => {
      setIsLoading(true);
      const resp = await api.userRequest().updateProfile(values, file.file);
      await api.userRequest().revalidateProfile();
      setIsLoading(false);
      if (resp.status) {
        toast.success(resp.message);
        onClose();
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

  return (
    <>
      <h2 className="text-2xl mb-10 font-medium text-center">Profile Information</h2>

      <label htmlFor="#" className="text-[#6B6B6B] text-sm dark:text-white">
        Photo
      </label>
      <div className="flex gap-4 mt-2 mb-4 items-center">
        <div className="w-[88px] h-[80px] rounded-full hover:cursor-pointer relative overflow-hidden">
          <Image
            src={file.src || userProfile?.avatar_url || '/dummy_profile.png'}
            alt="profile_picture"
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <div>
          <div className="flex gap-2 mb-3.5">
            <Button
              variant="text"
              className="text-green-700 flex gap-2 items-center"
              onClick={() => fileInputRef.current?.click()}
            >
              <span>Update</span>
              <SquarePen className="w-4 h-4" />
            </Button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
            {/*<Button variant="text" className="text-red-700">*/}
            {/*  Remove*/}
            {/*</Button>*/}
          </div>
          <span className="text-[#6B6B6B] text-sm">
            Recommended: Square JPG, PNG, or GIF, at least 1,000 pixels per side.
          </span>
        </div>
      </div>

      <InputText
        {...register('name', userProfile.name)}
        label="Nama"
        placeholder="Masukkan nama kamu"
        showCharCount
        maxlength={100}
      />
      <Select
        {...register('pronouns', userProfile.pronouns?.length ? userProfile.pronouns : [])}
        values={values}
        isMultiple
        label="Pronouns"
        placeholder="Add..."
      />
      <InputTextArea
        {...register('short_bio', userProfile.short_bio)}
        label="Bio Singkat"
        autoComplete="off"
        placeholder="Buat bio singkat untuk highligh profile mu"
        showCharCount
        maxlength={180}
      />
      <div className="w-full h-[1px] bg-neutral-300 mb-4"></div>

      <Button
        variant="text"
        type="link"
        href={`/${userProfile.username}/about`}
        onClick={onClose}
        className="flex flex-col text-sm text-black dark:text-white p-0"
      >
        <div className="flex justify-between mb-4">
          <h2 className="font-semibold">About Page</h2>
          <SquareArrowOutUpRight className="w-5 h-5 text-gray-500 dark:text-white" />
        </div>
        <p className="text-left">
          Personalisasi dengan gambar dan lainnya untuk melukiskan potret diri Anda yang lebih hidup daripada ‘Biodata
          Singkat’ Anda.
        </p>
      </Button>

      <div className="flex justify-end gap-2.5 mt-6">
        <Button outline variant="danger" className="rounded-lg" onClick={onClose}>
          <h2 className="font-semibold text-sm">Cancel</h2>
        </Button>
        <Button className="rounded-lg" onClick={onSubmit} isLoading={isLoading}>
          <h2 className="font-semibold text-sm">Save</h2>
        </Button>
      </div>
    </>
  );
};

const EditProfile = ({ userProfile }: { userProfile: IApi['UserProfile'] }) => {
  const modalRef = useRef<ModalRefObject>(null);

  return (
    <>
      <Button
        variant="text"
        className="mt-4 text-green-700 font-medium hover:underline"
        onClick={() => modalRef.current?.toggle(true)}
      >
        <h2>Edit Profile</h2>
      </Button>
      <Modal ref={modalRef} className="w-full sm:min-w-lg md:max-w-xl px-6 pb-10">
        <EditProfileForm userProfile={userProfile} onClose={() => modalRef.current?.toggle(false)} />
      </Modal>
    </>
  );
};

export default EditProfile;
