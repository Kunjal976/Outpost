
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { OrganizationSwitcher } from "@clerk/nextjs";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
} from '@clerk/nextjs';

const SiteHeader = () => {
  const pathname = usePathname();
  const isLandingPage = pathname === '/';

  const { isSignedIn, isLoaded } = useAuth();

  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-18 items-center justify-between border-b 
    border-white/10 bg-[#0a0a0a]/95 px-6 text-white backdrop-blur-md md:px-10">

      {/* Left: Logo */}
      <div className="flex items-center">
        <Link
          href={isSignedIn && !isLandingPage ? '/dashboard' : '/'}
          className="flex items-center"
        >
          <Image
            src="/social/brand/logo-navbar-dark.png"
            alt="Outpost"
            width={314}
            height={160}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>
      </div>

      {/* Center: Navigation */}
      {isLandingPage && (
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center
         gap-10 text-sm font-medium text-white/90 md:flex">

          <Link
            href="#features"
            className="transition-colors hover:text-white/60"
          >
            Product
          </Link>

          <Link
            href="#how-it-works"
            className="transition-colors hover:text-white/60"
          >
            How it works
          </Link>

          <Link
            href="#pricing"
            className="transition-colors hover:text-white/60"
          >
            Pricing
          </Link>

        </nav>
      )}

      {/* Right: Authentication */}
      <div className="flex items-center gap-3">

        {isLoaded && (
          <>
            <OrganizationSwitcher
              afterCreateOrganizationUrl="/dashboard"
              afterSelectOrganizationUrl="/dashboard"
            />
            <Show when="signed-out">
              <SignInButton mode="modal">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  Sign in
                </Button>
              </SignInButton>

              <SignUpButton mode="modal">
                <Button
                  variant="default"
                  size="sm"
                  className="bg-orange-500 text-white hover:bg-orange-600"
                >
                  Sign up
                </Button>
              </SignUpButton>
            </Show>

            <Show when="signed-in">
              <OrganizationSwitcher 
                afterCreateOrganizationUrl="/dashboard"
                afterSelectOrganizationUrl="dashboard"/>
                isLandingPage && (
                  <Button asChild size="sm">
                    <Link href="/dashboard">Dashboard</Link>
                  </Button>
                )
             
            </Show>
          </>
        )}

      </div>

    </header>
  );
};

export default SiteHeader;
