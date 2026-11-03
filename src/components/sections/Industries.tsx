import {
  ShoppingCart,
  Landmark,
  HeartPulse,
  GraduationCap,
  Plane,
  Truck,
  Building2,
  Smartphone,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const industries = [
  { icon: ShoppingCart, label: "E-commerce & Retail" },
  { icon: Landmark, label: "Banking & Finance" },
  { icon: HeartPulse, label: "Healthcare" },
  { icon: GraduationCap, label: "Education" },
  { icon: Plane, label: "Travel & Hospitality" },
  { icon: Truck, label: "Logistics & Delivery" },
  { icon: Building2, label: "Real Estate" },
  { icon: Smartphone, label: "Startups & SaaS" },
];

export default function Industries() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Trusted across industries"
          description="Businesses of every kind use TRUST CONNECT to reach their customers reliably across SMS, WhatsApp and Voice."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="group flex flex-col items-center gap-4 rounded-3xl border border-slate-100 bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/20 hover:shadow-card"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-purple transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                <Icon className="h-7 w-7" />
              </span>
              <span className="text-sm font-semibold text-brand-dark">
                {label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
