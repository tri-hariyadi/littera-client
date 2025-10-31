'use client';

import { useRef } from 'react';

import { Bell, LogOut, Plus, Search, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import Button from '@/components/button';
import AuthModal from '@/components/header/auth-modal';
import { ModalRefObject } from '@/components/modal/types';
import api from '@/lib/api';
import useIsMobile from '@/lib/hooks/use-is-mobile';
import { hideWord } from '@/lib/utils';
import { useAuthStore, useUserStore } from '@/store/auth-store';

import ThemeToggled from './theme-toggled';

import Dropdown, { DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../dropdown';
import Modal from '../modal';
import Show from '../show';

const Header = () => {
  const modalRef = useRef<ModalRefObject>(null);
  const isMobile = useIsMobile();
  const isAuthenticate = useAuthStore((state) => state.isAuthenticate);
  const setAuthenticate = useAuthStore((state) => state.setAuthenticate);
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);
  const router = useRouter();

  const logout = async () => {
    await api.userRequest().revalidateProfile();
    await api.userRequest().logout();
    setAuthenticate(false);
    setUser(null);
    router.replace('/');
    router.refresh();
  };

  if (isMobile === undefined) return null;

  if (isMobile) {
    return (
      <div className="h-16 w-full bg-white py-3 flex justify-end px-4 shadow-md fixed top-0 z-50 dark:bg-dark-primary">
        <div className="flex flex-1 justify-center">
          <div className="relative w-14 h-full">
            <Image src="/logo.png" priority sizes="56px" alt="littera-logo" fill className="object-contain" />
          </div>
        </div>
        <div className="absolute right-4">
          <ThemeToggled />
        </div>
      </div>
    );
  }

  return (
    <div className="h-16 w-full bg-white py-3 flex justify-center shadow-md fixed top-0 z-50 dark:border-b-1 dark:border-zinc-800 dark:bg-dark-primary">
      <div className="xl:min-w-7xl min-w-full xl:max-w-7xl px-4 hidden md:flex justify-between items-center">
        <div className="flex">
          <Link className="relative w-12 mr-2" href="/">
            <Image src="/logo.png" alt="littera-logo" fill sizes="48px" className="object-contain" />
          </Link>
          <Dropdown>
            <DropdownMenuTrigger>
              <div className="bg-[#F6F5F5] rounded-lg flex justify-center items-center px-4 py-2 outline outline-1 outline-transparent focus-within:outline-blue-500 dark:bg-dark-secondary dark:border-1 dark:border-zinc-800">
                <Search className="w-6 h-6 text-zinc-600 mr-2 dark:text-white" />
                <input
                  placeholder="Search"
                  type="text"
                  autoComplete="off"
                  className="text-black focus:outline-none focus:ring-0 focus:border-none w-72 dark:placeholder-zinc-400 dark:text-white"
                />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-96">
              <DropdownMenuItem
                onClick={() => {
                  console.log('Menu 1 Clicked');
                }}
              >
                <span>Tidak ada histori pencarian terakhir</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </Dropdown>
        </div>

        <div className="justify-between gap-5 flex">
          <ThemeToggled />
          <Button
            variant="text"
            type="link"
            href="/posts"
            className="w-10 h-10 flex justify-center items-center border-[1px] border-neutral-200 rounded-full p-2 dark:border-zinc-800 dark:bg-dark-secondary hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-zinc-800"
          >
            <Plus className="w-6 h-6 color text-zinc-600 dark:text-white" />
          </Button>
          <button className="w-10 h-10 flex justify-center items-center border-[1px] border-neutral-200 rounded-full p-2 dark:border-zinc-800 dark:bg-dark-secondary hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-zinc-800">
            <Bell className="w-6 h-6 color text-zinc-600 dark:text-white" />
          </button>
          <Show>
            <Show.When isTrue={isAuthenticate}>
              <Dropdown showOverlay={false}>
                <DropdownMenuTrigger>
                  <button className="rounded-full w-10 h-10 flex hover:cursor-pointer relative">
                    <Image src="/dummy_profile.png" alt="profile_picture" fill sizes="40px" className="object-fill" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <Link href={`/${user.username}`} className="flex gap-2 py-3">
                      <User className="w-5 h-5" />
                      <p className="text-sm">Profile</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="py-3" onClick={logout}>
                    <div className="flex gap-2 items-center">
                      <LogOut className="w-5 h-5" />
                      <p className="text-sm">Sign out</p>
                    </div>
                    <p className="text-xs mt-2 ml-7">{`${hideWord(user.email?.split('@')[0])}@${user.email?.split('@')[1]}`}</p>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </Dropdown>
            </Show.When>
            <Show.Else>
              <Button onClick={() => modalRef.current?.toggle(true)}>Get Started</Button>
              <Modal ref={modalRef} className="w-full sm:min-w-lg md:max-w-xl px-6 pb-10">
                <AuthModal onClose={() => modalRef.current?.toggle(false)} />
              </Modal>
            </Show.Else>
          </Show>
        </div>
      </div>
    </div>
  );
};

export default Header;
