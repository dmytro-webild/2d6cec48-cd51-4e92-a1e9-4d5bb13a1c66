"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Crown, Diamond, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLarge"
        background="aurora"
        cardStyle="gradient-bordered"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="CryptoWave"
      button={{
        text: "Launch App",
        href: "#",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardScroll
      background={{
        variant: "animated-grid",
      }}
      title="Unlock the Future of Finance with CryptoWave"
      description="Experience secure, swift, and smart digital asset management. Your gateway to the decentralized world of cryptocurrency."
      tagAnimation="none"
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      buttonAnimation="none"
      imageSrc="http://img.b2bpic.net/free-photo/cybersecurity-threats-map-with-real-time-pulse-visualization_23-2152001128.jpg"
      imageAlt="Futuristic crypto dashboard displaying real-time data and graphs"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "About CryptoWave: Pioneering the Next Generation of Digital Finance",
        },
      ]}
      buttons={[
        {
          text: "Our Mission",
          href: "#",
        },
      ]}
      buttonAnimation="none"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Ironclad Security Protocols",
          description: "Utilizing multi-layered encryption and decentralized architecture to protect your assets from all threats.",
          tag: "Security First",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-blue-background-with-many-small-details-generative-ai_169016-30142.jpg",
          imageAlt: "Digital shield icon representing advanced encryption",
        },
        {
          id: "f2",
          title: "Blazing-Fast Transactions",
          description: "Experience near-instantaneous deposits, withdrawals, and trades with our optimized blockchain infrastructure.",
          tag: "Speed & Efficiency",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendewring-cryptocurency-distribution-concept_23-2149901300.jpg",
          imageAlt: "Light trails representing fast data transfer",
        },
        {
          id: "f3",
          title: "Intelligent Market Analytics",
          description: "Gain a competitive edge with real-time data, predictive models, and customisable insights into the crypto market.",
          tag: "Data Insights",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-modern-laptop-with-rate-charts-display-while-man-woman-working-business-project-design-computer-screen-with-data-chart-information-finance-analysis-desk_482257-40065.jpg",
          imageAlt: "Sophisticated data analytics dashboard with charts",
        },
      ]}
      title="Advanced Features for Modern Crypto Enthusiasts"
      description="Dive deep into a suite of tools designed for performance, security, and ease of use, empowering your digital asset journey."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "24/7",
          title: "Uptime",
          items: [
            "Always available",
            "Reliable infrastructure",
          ],
        },
        {
          id: "m2",
          value: "100%",
          title: "Security Score",
          items: [
            "Audited & Verified",
            "User Protection",
          ],
        },
        {
          id: "m3",
          value: "50K+",
          title: "Active Users",
          items: [
            "Growing Community",
            "Global Reach",
          ],
        },
      ]}
      title="Our Impact in the Decentralized World"
      description="Key milestones and achievements driving the evolution of digital finance and earning the trust of our global community."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Starter",
          badgeIcon: Sparkles,
          price: "Free",
          subtitle: "Ideal for New Explorers",
          features: [
            "Basic Wallet",
            "Essential Trading Tools",
            "Community Support",
            "Limited API Access",
          ],
        },
        {
          id: "pro",
          badge: "Pro",
          badgeIcon: Crown,
          price: "$29/month",
          subtitle: "For Active Traders & Investors",
          features: [
            "Advanced Wallet Features",
            "Full Trading Suite",
            "Priority Support",
            "Extended API Limits",
          ],
        },
        {
          id: "premium",
          badge: "Enterprise",
          badgeIcon: Diamond,
          price: "Custom",
          subtitle: "Tailored for Institutions",
          features: [
            "Dedicated Account Manager",
            "White-label Solutions",
            "Institutional API Access",
            "Custom Integrations",
          ],
        },
      ]}
      title="Flexible Plans for Every Crypto Journey"
      description="From casual trading to institutional investments, find the perfect fit for your digital assets with our transparent pricing."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "CEO, TechInnovate",
          testimonial: "CryptoWave has revolutionized how we manage our digital assets. Their security and user interface are unmatched.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-redhead-man-with-laptop-looking-camera-cafe_1163-5162.jpg",
          imageAlt: "Portrait of Sarah Johnson",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "Financial Analyst, Global Capital",
          testimonial: "The analytical tools provided by CryptoWave are incredibly powerful. It's a game-changer for market insights.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-cafe_1098-13701.jpg",
          imageAlt: "Portrait of Michael Chen",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Marketing Director, Digital Horizons",
          testimonial: "An intuitive platform that makes crypto accessible. Their support team is also top-notch!",
          imageSrc: "http://img.b2bpic.net/free-photo/multi-colored-crayons-drawing-gray-background-top-view-with-copy-space-children-s-chalk-advertising-poster_166373-2042.jpg",
          imageAlt: "Portrait of Emily Rodriguez",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Software Engineer, BlockDev Solutions",
          testimonial: "As a developer, I appreciate the robust API and the seamless integration options. Truly a platform built for the future.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-beautiful-brunette-girl-black-hat-smiling_176420-8505.jpg",
          imageAlt: "Portrait of David Kim",
        },
        {
          id: "5",
          name: "Jessica Lee",
          role: "Community Lead, CryptoConnect",
          testimonial: "CryptoWave fosters an amazing community. It's more than just a platform; it's a movement.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cute-guy-carnival_23-2148311247.jpg",
          imageAlt: "Portrait of Jessica Lee",
        },
      ]}
      title="Voices of Trust: What Our Community Says"
      description="Hear from individuals and institutions who trust CryptoWave with their digital future and asset management."
      tagAnimation="none"
      buttonAnimation="none"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is CryptoWave?",
          content: "CryptoWave is a cutting-edge platform designed for managing, trading, and securing your digital assets with advanced tools and robust security.",
        },
        {
          id: "q2",
          title: "How secure are my funds with CryptoWave?",
          content: "We employ industry-leading security measures, including multi-factor authentication, cold storage for assets, and advanced encryption protocols to ensure your funds are safe.",
        },
        {
          id: "q3",
          title: "What cryptocurrencies does CryptoWave support?",
          content: "CryptoWave supports a wide range of major cryptocurrencies including Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and many more. New assets are added regularly.",
        },
        {
          id: "q4",
          title: "How can I get started?",
          content: "Simply sign up for a free account, complete our quick verification process, and you'll be ready to start exploring the world of digital finance.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common queries about CryptoWave, digital assets, security, and account management."
      tagAnimation="none"
      buttonAnimation="none"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      text="Ready to join the revolution? Connect with CryptoWave and embark on your journey into the future of finance."
      buttons={[
        {
          text: "Contact Us",
          href: "#",
        },
        {
          text: "Join Our Community",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="CryptoWave"
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Security",
              href: "#",
            },
            {
              label: "API",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Press",
              href: "#",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Support",
              href: "#contact",
            },
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 CryptoWave. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
