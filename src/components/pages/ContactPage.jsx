import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Query");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Get in Touch with <span className="text-emerald-600">PlayMates</span>
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Have questions about turf booking, registering your sports venue, or joining a tournament? Our team in Ahmedabad is here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column: Contact Details Cards (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-card border border-border/60 rounded-2xl p-6 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-foreground">Contact Information</h2>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Head Office</p>
                  <p className="text-muted-foreground mt-0.5 leading-relaxed">
                    PlayMates Sports Tech, Near S.G. Highway, Satellite, Ahmedabad, Gujarat 380015
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email Support</p>
                  <p className="text-muted-foreground mt-0.5">support@playmates.com</p>
                  <p className="text-muted-foreground">venues@playmates.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Customer Support</p>
                  <p className="text-muted-foreground mt-0.5">+91 99999 88888</p>
                  <p className="text-muted-foreground">+91 79846 68663</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-900/5 to-teal-900/10 border border-emerald-500/20 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-foreground mb-1">Are you a Venue Owner?</h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              List your turf or court on PlayMates to reach thousands of sports lovers in Ahmedabad.
            </p>
            <a
              href="mailto:partner@playmates.com"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              <span>Partner With Us</span>
              <Send className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Column: Contact Form (7 cols) */}
        <div className="md:col-span-7">
          <div className="bg-card border border-border/60 rounded-2xl p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-foreground">Message Sent Successfully!</h2>
                <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out, <strong>{name}</strong>. Our support team in Ahmedabad will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-foreground mb-4">Send Us a Message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vanshi Patel"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-xs text-foreground outline-none focus:border-emerald-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vanshi@gmail.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-xs text-foreground outline-none focus:border-emerald-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-xs text-foreground outline-none focus:border-emerald-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-xs text-foreground outline-none focus:border-emerald-600 transition-colors"
                    >
                      <option value="General Query">General Query</option>
                      <option value="Booking Help">Booking Help</option>
                      <option value="Venue Partnership">Venue Partnership</option>
                      <option value="Tournament Inquiry">Tournament Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-xs text-foreground outline-none focus:border-emerald-600 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-md shadow-emerald-950/10"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
