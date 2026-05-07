"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Phat's Barber Shop"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static",
      }}
      title="Phat's Barber Shop: Where Style Meets Precision"
      description="Experience the art of grooming in a classic, professional setting tailored to your needs."
      buttons={[
        {
          text: "Book an Appointment",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "h1",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-composition-shaving-objects_23-2148121968.jpg",
          imageAlt: "Barber shop station",
        },
        {
          id: "h2",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-bearded-barber-man-apron-cutting-his-hair-with-scissors-standing-orange-wall_141793-48433.jpg",
          imageAlt: "Barber at work",
        },
        {
          id: "h3",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-male-self-care-setting-still-life_23-2150326537.jpg",
          imageAlt: "Salon details",
        },
        {
          id: "h4",
          imageSrc: "http://img.b2bpic.net/free-photo/hairdresser-cutting-man-s-hair-barber-shop_23-2149186474.jpg",
          imageAlt: "Barber interior",
        },
        {
          id: "h5",
          imageSrc: "http://img.b2bpic.net/free-photo/dryin-process-small-dog-sits-table-dog-drying-by-professional_1157-48815.jpg",
          imageAlt: "Workplace view",
        },
        {
          id: "h6",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-selfcare-products_23-2149313022.jpg",
          imageAlt: "Studio vibe",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Crafting Your Look, Every Time"
      description={[
        "Founded with a passion for quality, Phat's Barber Shop provides more than just a haircut. We provide an experience designed to help you look your best and feel confident.",
        "Our masters combine traditional barbering techniques with modern precision to ensure you walk out looking sharper than ever.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          label: "Classic Cut",
          title: "Traditional Haircut",
          items: [
            "Precision scissoring",
            "Fade styling",
            "Expert grooming",
          ],
        },
        {
          id: "f2",
          label: "Shaves",
          title: "Hot Towel Shave",
          items: [
            "Hot towel preparation",
            "Straight razor shave",
            "Aftershave balm",
          ],
        },
        {
          id: "f3",
          label: "Beard Care",
          title: "Beard Grooming",
          items: [
            "Beard shaping",
            "Neck trim",
            "Essential beard oils",
          ],
        },
      ]}
      title="Our Services"
      description="Premium grooming solutions for the modern gentleman."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      members={[
        {
          id: "t1",
          name: "Phat Nguyen",
          role: "Head Barber",
          description: "15 years of precision cutting experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/adult-barber-uniform-laughing-hair-salon_23-2148181964.jpg",
        },
        {
          id: "t2",
          name: "Sarah Lee",
          role: "Stylist",
          description: "Expert in modern fades and beard shaping.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-hairdresser-posing-salon_23-2150462487.jpg",
        },
        {
          id: "t3",
          name: "David M.",
          role: "Barber",
          description: "Classic shaves and sharp edge-ups.",
          imageSrc: "http://img.b2bpic.net/free-photo/looking-side-thinking-young-handsome-male-barber-uniform-holding-spray-bottle-putting-comb-chin-isolated-white-background_141793-63329.jpg",
        },
        {
          id: "t4",
          name: "James L.",
          role: "Barber",
          description: "Specializing in traditional grooming techniques.",
          imageSrc: "http://img.b2bpic.net/free-photo/strict-slavic-middle-aged-male-barber-uniform-combing-beard-holding-scissors-isolated-purple-wall_141793-86101.jpg",
        },
      ]}
      title="Meet the Artists"
      description="Our team of skilled professionals are here to elevate your grooming standards."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$30",
          subtitle: "Basic Grooming",
          features: [
            "Standard haircut",
            "Neck trim",
            "Styling",
          ],
          buttons: [
            {
              text: "Book",
              href: "#contact",
            },
          ],
        },
        {
          id: "pro",
          badge: "Popular",
          price: "$50",
          subtitle: "Premium Look",
          features: [
            "Haircut & Wash",
            "Hot Towel Shave",
            "Beard Trim",
          ],
          buttons: [
            {
              text: "Book",
              href: "#contact",
            },
          ],
        },
        {
          id: "ultimate",
          badge: "Groomed",
          price: "$75",
          subtitle: "The Full Treatment",
          features: [
            "Haircut",
            "Hot Towel Shave",
            "Facial treatment",
            "Scalp massage",
          ],
          buttons: [
            {
              text: "Book",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Service Pricing"
      description="Simple, transparent pricing for our services."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Great service!",
          quote: "Best haircut I've ever had. Professional staff and cool vibe.",
          name: "Mark D.",
          role: "Regular Client",
          imageSrc: "http://img.b2bpic.net/free-photo/person-suffering-from-emotional-numbness_23-2151089771.jpg",
        },
        {
          id: "t2",
          title: "Sharp edge-up",
          quote: "I get my fade here every two weeks. Always perfect.",
          name: "Kevin S.",
          role: "Regular Client",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-getting-haircut_23-2150665403.jpg",
        },
        {
          id: "t3",
          title: "Top notch!",
          quote: "The hot towel shave is a game changer. Super relaxed.",
          name: "John R.",
          role: "New Client",
          imageSrc: "http://img.b2bpic.net/free-photo/barber-man-apron-holding-hair-cutting-machine-clenching-fist-happy-excited-standing-light-wall_141793-50560.jpg",
        },
        {
          id: "t4",
          title: "Highly recommended",
          quote: "Great atmosphere and friendly barbers. My new regular shop.",
          name: "Chris B.",
          role: "Regular Client",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-hairdresser-shop_23-2149220528.jpg",
        },
        {
          id: "t5",
          title: "Absolute quality",
          quote: "Phat really knows his craft. Always clean work.",
          name: "Alex K.",
          role: "Regular Client",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-young-handsome-barber-holding-hair-clippers-winner-cup-isolated-olive-green_141793-84218.jpg",
        },
      ]}
      title="Client Reviews"
      description="Hear what our loyal clients have to say about their experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do I need an appointment?",
          content: "Yes, we recommend booking an appointment to ensure you get your preferred time.",
        },
        {
          id: "q2",
          title: "Are walk-ins welcome?",
          content: "We do accept walk-ins based on availability, but appointments are prioritized.",
        },
        {
          id: "q3",
          title: "Do you carry hair products?",
          content: "Yes, we have a selection of pomades and oils available for purchase.",
        },
      ]}
      title="Common Questions"
      description="Find answers to our most commonly asked questions."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Booking"
      title="Ready to Look Your Best?"
      description="Book your appointment online and secure your spot today at Phat's Barber Shop."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:info@phatsbarbershop.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Book Now",
              href: "#contact",
            },
            {
              label: "Location",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Phat's Barber Shop"
      copyrightText="© 2025 Phat's Barber Shop"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
