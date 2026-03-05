import React from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="w-screen h-screen overflow-hidden bg-gradient-to-b from-[#ddf2fa] to-[#f9fdff]">
      <Header />
      <Sidebar />
      <div className="ml-[198px] mt-[76px] w-[calc(100%-198px)] h-[calc(100%-76px)] overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
