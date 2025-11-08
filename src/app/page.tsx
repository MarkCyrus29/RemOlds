import { Card } from "@/components/ui/Card";
import {
  Award,
  Badge,
  CheckCircle,
  Clock,
  DollarSign,
  Hammer,
  Handshake,
  MapPin,
  Package,
  Paintbrush,
  Phone,
  PhoneCallIcon,
  Shield,
  Target,
  Trees,
  TrendingUp,
  Users2,
  Wrench,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <Mission />
      <BusinessInfo />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative bg-linear-to-br from-[#5B8FA3] via-[#6B9FB3] to-[#7BAFC3] text-white py-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid-white opacity-15"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col justify-center items-center">
          <h1 className="text-5xl md:text-6xl mb-6 text-white!">
            Your Trusted Handyman Service
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Your trusted handyman service in Wilmington, NC
          </p>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <Clock className="w-8 h-8" />
              <span className="text-sm">Same-Day Service Available</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <CheckCircle className="w-8 h-8" />
              <span className="text-sm">Licensed & Insured</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <Phone className="w-8 h-8" />
              <span className="text-sm">8:00 AM - Midnight</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 bg-white text-[#5B8FA3] hover:bg-gray-100 text-lg px-6 py-3 rounded-lg transition-color"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <Link
              href="/services"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#5B8FA3] text-lg px-4 py-3 rounded-lg transition-color"
            >
              View Our Services
            </Link>
          </div>

          <p className="mt-6 text-white/80 text-base flex gap-3 items-center text-shadow-lg">
            <PhoneCallIcon className="h-5 w-5" /> Just call us when you need us
            • Available 7 days a week
          </p>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]">
                <Image
                  src="https://images.unsplash.com/photo-1608752503578-52f35965e3d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwcmVwYWlyJTIwbWFpbnRlbmFuY2V8ZW58MXx8fHwxNzYxOTAzODI0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Home repair services"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-[250px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-3xl">⭐</div>
                  <div>
                    <div className="text-2xl">5.0</div>
                    <div className="text-sm text-gray-600">Customer Rating</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="badge">About Us</div>
              <h2 className="text-4xl mb-6 ">
                Your Trusted Local Handyman Team
              </h2>
              <p className=" mb-6 text-lg">
                <strong>RemOlds</strong> is a Wilmington-based repair and
                remodeling company founded to provide{" "}
                <strong>quick, affordable, and trustworthy solutions</strong>
                for everyday home and business repair needs. From basic fixes to
                full handyman services, our mission is to offer{" "}
                <strong>
                  a helping hand to those who need reliable support
                </strong>
                without the hassle or high cost of major contractors.
              </p>

              <div className="bg-white border-l-4 border-[#5B8FA3] p-6 rounded-r-lg shadow-md mb-6">
                <h3 className="text-xl mb-3 text-gray-900">
                  What Sets Us Apart
                </h3>
                <p className="">
                  At <strong>Remold LLC</strong>,{" "}
                  {`we believe quality repairs
                  shouldn’t come with long waits or high prices. Founded in
                  Wilmington, North Carolina, we’re a local team dedicated to
                  helping homeowners and small businesses with dependable,
                  affordable, and efficient repair solutions. What sets us apart
                  is our commitment to being fast, friendly, and transparent —
                  no hidden fees, no runaround, just honest work done right the
                  first time. We specialize in the small jobs most contractors
                  overlook, from fixing leaks and patching drywall to installing
                  ceiling fans, mounting TVs, and refreshing paint. Every
                  project, big or small, is handled with care, craftsmanship,
                  and a personal touch. Because we live and work in the same
                  community we serve, we understand the needs of coastal homes —
                  from humidity to storm wear — and take pride in keeping
                  Wilmington’s homes and businesses safe, functional, and
                  beautiful.`}
                </p>
              </div>

              <div className="bg-[#5B8FA3]/10 rounded-lg p-4 text-center">
                <div className="text-sm ">
                  <strong>Hours Of Operation:</strong>
                  {` 8:00AM – Midnight / Just call us when you
                  need us.`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const serviceCards = [
    {
      icon: Wrench,
      name: "Plumbing & Fixtures",
      color: "bg-[#5A6268]",
      items: [
        "Leaky faucets/toilet repair",
        "Drain unclogging",
        "Toilet/showerhead replacement",
      ],
    },
    {
      icon: Zap,
      name: "Electrical",
      color: "bg-[#8DBED9]",
      items: [
        "Light fixture replacement",
        "Outlet/switch upgrades",
        "Ceiling fan installation",
        "Smoke detector installation",
      ],
    },
    {
      icon: Paintbrush,
      name: "Painting & Finishing",
      color: "bg-[#E4A179]",
      items: [
        "Interior painting",
        "Exterior painting",
        "Touch-ups and trim work",
      ],
    },
    {
      icon: Hammer,
      name: "Drywall & Carpentry",
      color: "bg-[#90D190]",
      items: ["Wall repairs", "Crown molding", "Cabinet hanging", "Door fixes"],
    },
    {
      icon: Package,
      name: "Assembly & Installation",
      color: "bg-[#B8D7F5]",
      items: [
        "Furniture assembly",
        "TV wall mounting",
        "Mirror installation",
        "Appliances",
        "Garage organization",
      ],
    },
    {
      icon: Trees,
      name: "Outdoor Services",
      color: "bg-[#E0B3E0]",
      items: ["Fence repair", "Pressure washing", "Deck staining"],
    },
    {
      icon: Shield,
      name: "Safety & Accessibility",
      color: "bg-[#2A7A9E]",
      items: [
        "Door lock changes",
        "Grab bar installation",
        "Garage door repair",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 flex flex-col justify-center items-center">
            <div className="badge w-38! mb-4 bg-[#5B8FA3] text-white">
              Our Services
            </div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Everything You Need, One Call Away
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We specialize in a wide range of repair, installation, and light
              remodeling services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {serviceCards.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index}>
                  <div>
                    <div
                      className={`${service.color} w-14 h-14 rounded-lg flex items-center justify-center mb-3`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="font-semibold! text-xl">{service.name}</h4>
                  </div>
                  <div>
                    <ul className="space-y-2">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 ">
                          <span className="text-[#5B8FA3] ">✓</span>
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="linear text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl mb-3 text-white!">Our Approach</h3>
            <p className="text-lg mb-6 text-white/90!">
              We prioritize <strong>speed</strong>,{" "}
              <strong>transparency</strong>, and{" "}
              <strong>customer satisfaction</strong> with flat-rate pricing
              options and quick turnaround times.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="rounded-full bg-white/20 text-white border-white/30 px-4 py-2">
                Same/Next-Day Service
              </div>
              <div className="rounded-full bg-white/20 text-white border-white/30 px-4 py-2">
                Transparent Pricing
              </div>
              <div className="rounded-full bg-white/20 text-white border-white/30 px-4 py-2">
                Quality Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Mission() {
  const competitiveEdges = [
    "Same-day or next-day availability",
    "Honest, transparent pricing",
    "Personable, trustworthy service from a local team",
    "Quick-turnaround, high-demand services",
    "Flexible to customer needs with growing specialty services",
  ];

  return (
    <section className="py-20 bg-linear-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 flex flex-col items-center">
            <div className="badge w-38! mb-4 bg-[#5B8FA3] text-white ">
              Our Mission
            </div>
            <h2>Making Homes Better, One Repair at a Time</h2>
          </div>

          <Card className="mb-8 border-none shadow-lg linear text-white hover:scale-100! ">
            <div className="pt-6">
              <div className="flex items-start gap-4">
                <Target className="w-8 h-8 shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl mb-3 text-white!">Our Mission</h3>
                  <p className="text-lg text-white/95">
                    To provide{" "}
                    <strong>
                      affordable, dependable handyman and repair services
                    </strong>{" "}
                    that make homes safer, more functional, and more
                    comfortable—ensuring no job is too big or small, without the
                    hassle of a large contractor.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="hover:scale-100!">
            <div className="pt-6">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-[#5B8FA3] shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-2 text-gray-900">Market Focus</h3>
                  <p className="">
                    The Greater Wilmington Area and surrounding neighborhoods.
                    We proudly serve homeowners, renters, landlords, property
                    managers, small business owners, and aging or disabled
                    residents needing safety and accessibility services.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-6 p-8">
            <h3 className="text-2xl mb-6 text-gray-900 text-center">
              Our Competitive Edge
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {competitiveEdges.map((edge, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-gray-50 rounded-lg p-4"
                >
                  <div className="w-6 h-6 rounded-full bg-[#5B8FA3] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="">{edge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BusinessInfo() {
  const goals = [
    {
      icon: Award,
      title: "Build Customer Base",
      description:
        "Establish a solid reputation through word-of-mouth and review platforms",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Handshake,
      title: "Expand Partnerships",
      description:
        "Grow relationships with landlords, realtors, and small businesses",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Users2,
      title: "Professional Growth",
      description:
        "Obtain full licensing and insurance to scale service offerings",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: TrendingUp,
      title: "Market Leadership",
      description: "Become the go-to name for handyman solutions in Wilmington",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <section className="py-20 bg-white mb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 ">
            <div className="mt-6">
              <h2 className="mb-6 ">Our Team & Approach</h2>
              <p className="mb-4">
                Remold LLC currently operates with a lean team of skilled field
                technicians to complete jobs and a dedicated dispatcher to
                handle calls, scheduling, and quotes.
              </p>
              <p>
                We plan to scale operations as demand grows, adding certified
                trades, expanding into larger remodeling projects, and
                formalizing subcontractor relationships.
              </p>
            </div>

            <div className="linear rounded-2xl p-8">
              <h3 className="mb-6 text-white!">Why Start Small Works</h3>
              <ul className="space-y-3">
                {[
                  "Personalized attention to every project",
                  "Direct communication with technicians",
                  "Flexible scheduling and quick response",
                  "Lower overhead means better prices",
                ].map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-white!"
                  >
                    <span className="text-2xl">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className=" mb-8 text-center">Our Goals for 2025-2026</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {goals.map((goal, index) => {
                const Icon = goal.icon;
                return (
                  <Card key={index}>
                    <div className="pt-6 text-center">
                      <div
                        className={`${goal.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg mb-2">{goal.title}</h3>
                      <p className="text-sm text-gray-600">
                        {goal.description}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
