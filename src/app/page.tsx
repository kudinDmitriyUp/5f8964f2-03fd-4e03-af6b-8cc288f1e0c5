"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitStacked from '@/components/sections/hero/HeroSplitStacked';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Award, CheckCircle, Droplets, Globe, HelpCircle, Mail, Shield, Sparkles, Star, TrendingUp, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="large"
      sizing="medium"
      background="radialGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="outline"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="PureVine"
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "Why Premium", id: "features" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitStacked
          title="Elevate Your Refreshment Experience"
          description="Discover PureVine premium beverages crafted from the finest natural ingredients. Every sip delivers sophistication, wellness, and pure delight."
          tag="Premium Collection"
          tagIcon={Sparkles}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607770510-fbl1mgoa.jpg",
              imageAlt: "Premium beverage bottle"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607771227-hhyhpqct.jpg",
              imageAlt: "Luxury sparkling water"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607771957-bqetafis.jpg",
              imageAlt: "Craft beverage selection"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607772933-hl0gcbif.jpg",
              imageAlt: "Organic juice bottle"
            }
          ]}
          stackedVariant="card"
          imagePosition="right"
          buttons={[
            { text: "Shop Now", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Beverages"
          description="Explore our curated selection of premium drinks, each crafted with meticulous attention to quality and taste."
          tag="Best Sellers"
          tagIcon={Zap}
          products={[
            {
              id: "1",
              name: "Pure Sparkling Water",
              price: "$4.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607773616-6evrc65t.jpg",
              imageAlt: "Premium sparkling water bottle"
            },
            {
              id: "2",
              name: "Energy Vitality Blend",
              price: "$6.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607774715-ilv7kn7i.jpg",
              imageAlt: "Organic energy drink bottle"
            },
            {
              id: "3",
              name: "Kombucha Probiotic",
              price: "$7.49",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607775684-pnkjrr0g.jpg",
              imageAlt: "Luxury kombucha bottle"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          buttons={[
            { text: "View All Products", href: "#" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSeven
          title="Why Choose PureVine"
          description="We stand for premium quality, natural ingredients, and sustainable practices in every bottle we produce."
          tag="Quality Assurance"
          tagIcon={CheckCircle}
          features={[
            {
              id: 1,
              title: "100% Natural Ingredients",
              description: "No artificial additives, preservatives, or synthetic flavors. Every ingredient is carefully sourced from organic suppliers worldwide.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607777301-cvrg8sps.jpg",
              imageAlt: "Natural organic ingredients"
            },
            {
              id: 2,
              title: "Rigorous Quality Testing",
              description: "Each batch undergoes comprehensive laboratory testing to ensure purity, safety, and nutritional integrity.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607776409-2avkewiy.jpg",
              imageAlt: "Quality control testing"
            },
            {
              id: 3,
              title: "Eco-Conscious Packaging",
              description: "Recyclable bottles and sustainable packaging materials minimize environmental impact without compromising product premium feel.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607777991-wvv2tk9j.jpg",
              imageAlt: "Eco-friendly packaging"
            }
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          buttons={[
            { text: "Our Process", href: "#" }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="PureVine by the Numbers"
          description="Trusted by thousands of wellness-conscious consumers worldwide."
          tag="Impact"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              icon: Users,
              title: "Happy Customers",
              value: "50,000+"
            },
            {
              id: "2",
              icon: Droplets,
              title: "Bottles Produced",
              value: "2M+"
            },
            {
              id: "3",
              icon: Award,
              title: "Awards Won",
              value: "12"
            },
            {
              id: "4",
              icon: Globe,
              title: "Countries Shipped",
              value: "25+"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="scale-rotate"
          textboxLayout="default"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real feedback from real people who trust PureVine for their daily wellness."
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Wellness Coach",
              company: "Mindful Living Co",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607779366-0fni0bhb.jpg",
              imageAlt: "Sarah Mitchell portrait"
            },
            {
              id: "2",
              name: "James Chen",
              role: "Fitness Entrepreneur",
              company: "Elite Health",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607780048-7tcwpb1c.jpg",
              imageAlt: "James Chen portrait"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "Nutritionist",
              company: "Pure Health Solutions",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607780798-xfjvlxb9.jpg",
              imageAlt: "Emma Rodriguez portrait"
            },
            {
              id: "4",
              name: "Michael Park",
              role: "CEO, Tech Startup",
              company: "InnovateCorp",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607781323-s8wub265.jpg",
              imageAlt: "Michael Park portrait"
            },
            {
              id: "5",
              name: "Lisa Thompson",
              role: "Lifestyle Blogger",
              company: "Wellness Journal",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607782066-u6ikezes.jpg",
              imageAlt: "Lisa Thompson portrait"
            },
            {
              id: "6",
              name: "David Wilson",
              role: "Personal Trainer",
              company: "Fit Studio",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607782810-tzsorcal.jpg",
              imageAlt: "David Wilson portrait"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="opacity"
          textboxLayout="default"
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofTwo
          title="Certified & Trusted"
          description="PureVine meets the highest industry standards and certifications for quality, sustainability, and health."
          tag="Partnerships"
          tagIcon={Shield}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607783528-qg9dq9pt.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607784522-u75kj8m2.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607785250-w692dkgh.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607785763-dznmozia.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607786428-ylll10er.jpg"
          ]}
          textboxLayout="default"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about PureVine premium beverages."
          tag="Support"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "What makes PureVine different from other beverage brands?",
              content: "PureVine combines rigorous quality standards, 100% natural ingredients, and sustainable practices. Every bottle is crafted with premium ingredients sourced from certified organic suppliers, and we conduct comprehensive testing at every production stage."
            },
            {
              id: "2",
              title: "Are your drinks suitable for all dietary preferences?",
              content: "Yes. Our product line includes options for vegans, those with gluten sensitivities, and various dietary restrictions. Each product is clearly labeled with ingredient information. Check our product pages for detailed allergen information."
            },
            {
              id: "3",
              title: "How long do beverages stay fresh?",
              content: "Our unopened bottles maintain optimal freshness for 12-18 months when stored in a cool, dark place. Once opened, we recommend consuming within 5-7 days for best taste and quality."
            },
            {
              id: "4",
              title: "Do you offer bulk orders or corporate gifting?",
              content: "Absolutely. We provide special pricing for bulk orders and offer customizable corporate gift packages. Contact our sales team at sales@purevine.com for more information."
            },
            {
              id: "5",
              title: "What is your return and satisfaction policy?",
              content: "We stand behind every bottle. If you're not completely satisfied, we offer a 30-day money-back guarantee. No questions asked."
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764607778796-awk8a2r2.jpg"
          imageAlt="Customer service support"
          mediaPosition="right"
          animationType="smooth"
          textboxLayout="default"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Newsletter"
          title="Stay Updated on New Releases"
          description="Subscribe to receive exclusive offers, new product launches, and wellness tips delivered straight to your inbox."
          tagIcon={Mail}
          inputPlaceholder="your@email.com"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe anytime. No spam, only curated content."
          mediaPosition="left"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          copyrightText="© 2025 PureVine. All rights reserved."
          columns={[
            {
              title: "Shop",
              items: [
                { label: "All Products", href: "products" },
                { label: "Featured", href: "products" },
                { label: "New Arrivals", href: "products" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Story", href: "about" },
                { label: "Sustainability", href: "#" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Contact Us", href: "contact" },
                { label: "FAQs", href: "faq" },
                { label: "Returns", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}