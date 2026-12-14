import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { AuroraText } from "../components/common/AuroraText";
import { GlassCopyBtn } from "../components/common/GlassCopyBtn";
import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { SocialIcon } from "../components/common/SocialIcon";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { Footer } from "../components/layout/Footer";
import { EMAIL, SOCIALS } from "../data/siteData";
import { sendContactMessage } from "../lib/contactService";
import { triggerToast } from "../lib/utils";

export function BookACallPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentInfo, setSentInfo] = useState<{ needsActivation?: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    setErrorMsg(null);
    setSending(true);
    try {
      const result = await sendContactMessage({ name, email, subject, message, honey });
      setSentInfo({
        needsActivation: result.needsActivation,
        message: result.message,
      });
      triggerToast(
        result.needsActivation ? "Activation Email Sent" : "Message Sent",
        result.needsActivation ? `Check ${EMAIL} to activate` : `Delivered to ${EMAIL}`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to send message.";
      setErrorMsg(msg);
      triggerToast("Send Failed", "Please try again or email directly");
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setSentInfo(null);
    setErrorMsg(null);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full min-h-screen overflow-hidden">
      <ProgressiveBlur position="top" />
      <SubpageHeaderBg />

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-36 pb-20">
        <div className="text-center mb-12">
          <p className="font-CodeFont text-xs tracking-[0.25em] text-neutral-400 dark:text-neutral-700 mb-3">
            CONTACT ME
          </p>
          <h1 className="font-Eb_Garamond text-4xl md:text-6xl text-white dark:text-black mb-5">
            Let&apos;s Get <AuroraText className="italic">In Touch</AuroraText>
          </h1>
          <p className="font-CodeFont text-sm text-neutral-400 dark:text-neutral-700 max-w-xl mx-auto mb-6">
            Have a question, project idea, or opportunity? Drop a message below and it goes straight to my inbox.
          </p>
          <div className="flex flex-col items-center gap-4 mt-1">
            <GlassCopyBtn
              command={EMAIL}
              className="text-slate-200 dark:text-black font-CodeFont text-sm"
            />
            <div className="flex items-center gap-4 mt-1">
              {SOCIALS.map((s) => (
                <SocialIcon key={s.name} iconName={s.icon} url={s.url} name={s.name} />
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 dark:border-black/15 bg-[#141414]/90 dark:bg-neutral-50/90 backdrop-blur-xl p-6 sm:p-10 shadow-2xl">
          {sentInfo ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto" />
              <h2 className="font-Eb_Garamond text-3xl text-white dark:text-black">
                {sentInfo.needsActivation ? "One-Time Activation Needed" : "Message Sent!"}
              </h2>
              <p className="font-CodeFont text-sm text-neutral-400 dark:text-neutral-600 max-w-md mx-auto leading-relaxed">
                {sentInfo.needsActivation ? (
                  <>
                    FormSubmit sent a one-time activation link to{" "}
                    <strong className="text-white dark:text-black">{EMAIL}</strong>. Click that link
                    once in your Gmail inbox to start receiving all future submissions directly.
                  </>
                ) : (
                  <>
                    Thanks {name || "there"}! {sentInfo.message} I&apos;ll get back to you soon.
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-4 px-5 py-2 rounded-xl bg-white/10 dark:bg-black/10 text-white dark:text-black font-CodeFont text-xs hover:bg-white/20 transition cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Hidden honeypot for spam bots */}
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3 pb-4 border-b border-white/10 dark:border-black/10">
                <span className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400 dark:text-purple-600">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-alata text-lg text-white dark:text-black">
                    Send a Direct Message
                  </h2>
                  <p className="font-CodeFont text-xs text-neutral-400 dark:text-neutral-600">
                    Delivered directly to {EMAIL}
                  </p>
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-CodeFont text-red-300 dark:text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mb-1.5">
                    Your Name
                  </label>
                  <input
                    required
                    disabled={sending}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl bg-black/40 dark:bg-white border border-white/10 dark:border-black/15 px-4 py-2.5 text-sm font-CodeFont text-white dark:text-black outline-none focus:border-purple-500/50 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    disabled={sending}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-black/40 dark:bg-white border border-white/10 dark:border-black/15 px-4 py-2.5 text-sm font-CodeFont text-white dark:text-black outline-none focus:border-purple-500/50 disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label className="block font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mb-1.5">
                  Subject
                </label>
                <input
                  required
                  disabled={sending}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, internship, or quick hello..."
                  className="w-full rounded-xl bg-black/40 dark:bg-white border border-white/10 dark:border-black/15 px-4 py-2.5 text-sm font-CodeFont text-white dark:text-black outline-none focus:border-purple-500/50 disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block font-CodeFont text-xs text-neutral-400 dark:text-neutral-600 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  disabled={sending}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're working on or how I can help..."
                  className="w-full rounded-xl bg-black/40 dark:bg-white border border-white/10 dark:border-black/15 px-4 py-2.5 text-sm font-CodeFont text-white dark:text-black outline-none focus:border-purple-500/50 resize-none disabled:opacity-60"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject || "Hello Nagender")}&body=${encodeURIComponent(message)}`}
                  className="text-xs font-CodeFont text-neutral-400 dark:text-neutral-600 hover:text-white dark:hover:text-black underline"
                >
                  Or open in default email app ↗
                </a>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black dark:bg-black dark:text-white px-7 py-3 text-sm font-alata font-semibold hover:opacity-90 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
