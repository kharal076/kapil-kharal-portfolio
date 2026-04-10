import { SectionTitle } from "@/components/atoms/SectionTitle";
import { Button } from "@/components/atoms/Button";
import { Divider } from "@/components/atoms/Divider";
import { ContactItem } from "@/components/molecules/ContactItem";
import { SocialLink } from "@/components/molecules/SocialLink";
import { portfolioData } from "@/lib/data";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function ContactSection() {
  const { personal, social } = portfolioData;

  return (
    <div className="space-y-10 animate-fade-up">
      <SectionTitle
        number="01"
        title="Get In Touch"
        subtitle="Open to new projects, collaborations, and conversations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contact details */}
        <div className="space-y-6">
          <div className="space-y-4">
            <ContactItem icon={Mail} label="Email" value={personal.email} href={`mailto:${personal.email}`} />
            <ContactItem icon={Phone} label="Phone" value={personal.phone} href={`tel:${personal.phone}`} />
            <ContactItem icon={MapPin} label="Location" value={personal.location} />
          </div>

          <Divider />

          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-ink-400 mb-3">Social</p>
            <div className="flex gap-2">
              {social.map((s) => (
                <SocialLink key={s.label} {...s} />
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-ink-900 to-ink-800 rounded-2xl p-6 text-cream relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20"
              style={{ background: "#C9A84C", transform: "translate(30%, -30%)" }} />
            <p className="font-mono text-xs uppercase tracking-widest text-gold mb-2">Response time</p>
            <p className="font-display text-xl font-bold">Within 24 hours</p>
            <p className="text-sm text-ink-300 mt-1">I reply to all messages promptly.</p>
          </div>
        </div>

        {/* Message form */}
        <div className="bg-white border border-ink-100 rounded-2xl p-6 shadow-sm">
          <p className="font-display text-lg font-bold text-ink-900 mb-5">Send a message</p>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-ink-400 block mb-1.5">First Name</label>
                <input
                  type="text"
                  placeholder="John"
                  className="w-full px-4 py-2.5 rounded-xl border border-ink-200 text-sm font-body text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-ink-400 focus:ring-2 focus:ring-ink-100 transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-ink-400 block mb-1.5">Last Name</label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="w-full px-4 py-2.5 rounded-xl border border-ink-200 text-sm font-body text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-ink-400 focus:ring-2 focus:ring-ink-100 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-ink-400 block mb-1.5">Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-ink-200 text-sm font-body text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-ink-400 focus:ring-2 focus:ring-ink-100 transition-all"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-ink-400 block mb-1.5">Message</label>
              <textarea
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-2.5 rounded-xl border border-ink-200 text-sm font-body text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-ink-400 focus:ring-2 focus:ring-ink-100 transition-all resize-none"
              />
            </div>
            <Button variant="primary" size="md" icon={Send} iconPosition="right" className="w-full justify-center">
              Send Message
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
