import NewsSlider from "@/components/NewsSlider";
import ServiceCard from "@/components/ServiceCard";
import NewsCard from "@/components/NewsCard";
import {
  Phone,
  Hospital,
  Stethoscope,
  Ambulance,
  Flame,
  Pill,
  Droplet,
  Bus,
  Train,
  Car,
  Map,
  Receipt,
  Zap,
  FileText,
  MapPin,
  Vote,
  Wrench,
  ShowerHead,
  Hammer,
  Settings,
  Store,
  Warehouse,
  BookOpen,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();

  const handleServiceClick = (service: string) => {
    toast({
      title: "শীঘ্রই আসছে",
      description: `${service} সার্ভিস শীঘ্রই যুক্ত করা হবে`,
    });
  };

  const essentialServices = [
    { icon: Phone, title: "পুলিশ স্টেশন", color: "primary" },
    { icon: Hospital, title: "হাসপাতাল", color: "secondary" },
    { icon: Stethoscope, title: "ডাক্তার", color: "accent" },
    { icon: Ambulance, title: "অ্যাম্বুলেন্স", color: "primary" },
    { icon: Flame, title: "ফায়ার সার্ভিস", color: "secondary" },
    { icon: Pill, title: "মেডিকেল স্টোর", color: "accent" },
    { icon: Droplet, title: "ব্লাড ডোনর", color: "primary" },
  ];

  const transportServices = [
    { icon: Bus, title: "বাস রুট", color: "secondary" },
    { icon: Train, title: "ট্রেন টাইম", color: "primary" },
    { icon: Car, title: "অটো ভাড়া", color: "accent" },
    { icon: Map, title: "লোকাল ম্যাপ", color: "secondary" },
  ];

  const govtServices = [
    { icon: Receipt, title: "রেশন তথ্য", color: "accent" },
    { icon: Zap, title: "বিদ্যুৎ বিল", color: "primary" },
    { icon: FileText, title: "জন্মসনদ", color: "secondary" },
    { icon: MapPin, title: "পিন কোড", color: "accent" },
    { icon: Vote, title: "ভোটার তথ্য", color: "primary" },
  ];

  const localDirectory = [
    { icon: Wrench, title: "ইলেকট্রিশিয়ান", color: "secondary" },
    { icon: ShowerHead, title: "প্লাম্বার", color: "primary" },
    { icon: Hammer, title: "কার্পেন্টার", color: "accent" },
    { icon: Settings, title: "মেকানিক", color: "secondary" },
    { icon: Store, title: "দোকান", color: "primary" },
    { icon: Warehouse, title: "গ্যারাজ", color: "accent" },
    { icon: BookOpen, title: "টিউশন", color: "secondary" },
  ];

  const latestNews = [
    {
      title: "স্থানীয় বাজারে সবজির দাম বৃদ্ধি",
      excerpt: "এই সপ্তাহে বাজারে সবজির দাম প্রায় ২০% বেড়ে গেছে। স্থানীয় ব্যবসায়ীরা বলছেন...",
      category: "অর্থনীতি",
      time: "১ ঘন্টা আগে",
      image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=400",
      comments: 12,
    },
    {
      title: "স্থানীয় ক্রিকেট টুর্নামেন্ট শুরু হচ্ছে রবিবার",
      excerpt: "শহরের বিভিন্ন ক্লাবের মধ্যে ক্রিকেট টুর্নামেন্ট অনুষ্ঠিত হবে...",
      category: "খেলাধুলা",
      time: "৩ ঘন্টা আগে",
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=400",
      comments: 8,
    },
    {
      title: "শহরে নতুন পার্ক উদ্বোধন",
      excerpt: "শহরের কেন্দ্রস্থলে একটি নতুন পার্ক উদ্বোধন করা হয়েছে যেখানে...",
      category: "শহর",
      time: "৫ ঘন্টা আগে",
      image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=400",
      comments: 15,
    },
    {
      title: "স্থানীয় স্কুলে পুরস্কার বিতরণী অনুষ্ঠান",
      excerpt: "মাধ্যমিক পরীক্ষায় কৃতিত্বপূর্ণ ফলাফল অর্জনকারী ছাত্রছাত্রীদের...",
      category: "শিক্ষা",
      time: "৭ ঘন্টা আগে",
      comments: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent text-white p-4 shadow-elevated sticky top-0 z-50">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold">স্থানীয় সংবাদ ও সেবা</h1>
          <p className="text-sm text-white/90">আপনার এলাকার সমস্ত তথ্য এক জায়গায়</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Breaking News Slider */}
        <section>
          <NewsSlider />
        </section>

        {/* Essential Services */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-foreground">জরুরি সেবা</h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {essentialServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                color={service.color}
                onClick={() => handleServiceClick(service.title)}
              />
            ))}
          </div>
        </section>

        {/* Transport Info */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-foreground">যাতায়াত তথ্য</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {transportServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                color={service.color}
                onClick={() => handleServiceClick(service.title)}
              />
            ))}
          </div>
        </section>

        {/* Government Services */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-foreground">সরকারি সেবা</h2>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {govtServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                color={service.color}
                onClick={() => handleServiceClick(service.title)}
              />
            ))}
          </div>
        </section>

        {/* Local Directory */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-foreground">স্থানীয় সেবা</h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {localDirectory.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                color={service.color}
                onClick={() => handleServiceClick(service.title)}
              />
            ))}
          </div>
        </section>

        {/* Latest News */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-foreground">সর্বশেষ খবর</h2>
          <div className="space-y-4">
            {latestNews.map((news, index) => (
              <NewsCard key={index} {...news} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
