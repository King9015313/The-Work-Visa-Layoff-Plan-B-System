import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NavbarAndProgress } from './components/NavbarAndProgress';
import { HeroSection } from './components/HeroSection';
import { StakesAndTimeline } from './components/StakesAndTimeline';
import { CommandCenterExplorer } from './components/CommandCenterExplorer';
import { ValueBreakdownAndAudit } from './components/ValueBreakdownAndAudit';
import { ComparisonFitAndPricing } from './components/ComparisonFitAndPricing';
import { FaqAndFooter } from './components/FaqAndFooter';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal sticky bottom conversion bar cleanly only after scrolling past the hero
      setShowStickyBar(window.scrollY > 640);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openCheckout = () => setIsCheckoutOpen(true);
  const closeCheckout = () => setIsCheckoutOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#0F1D36]">
        <NavbarAndProgress
          onOpenCheckout={openCheckout}
          showStickyBar={showStickyBar && !isCheckoutOpen}
        />

        <main className="flex-1">
          <HeroSection onOpenCheckout={openCheckout} />
          <StakesAndTimeline />
          <CommandCenterExplorer />
          <ValueBreakdownAndAudit onOpenCheckout={openCheckout} />
          <ComparisonFitAndPricing />
          <FaqAndFooter onOpenCheckout={openCheckout} />
        </main>

        <CheckoutModal isOpen={isCheckoutOpen} onClose={closeCheckout} />
      </div>
    </MotionConfig>
  );
}
