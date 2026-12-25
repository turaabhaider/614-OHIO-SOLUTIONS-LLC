import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2, ExternalLink } from "lucide-react";
import { CONTACT_INFO, PROJECT_TYPES } from "../data/ohioSolutionsData";
import { FacebookIcon } from "./SocialIcons";

const EstimateSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    propertyLocation: "",
    projectType: "",
    timeline: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildEmailPayload = () => {
    const subject = `Estimate Request: ${
      formData.projectType || "Project Inquiry"
    } — ${formData.fullName || "Client"}`;

    const bodyLines = [
      `Full Name: ${formData.fullName}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Property Location: ${formData.propertyLocation}`,
      `Project Type: ${formData.projectType || "Not specified"}`,
      `Estimated Project Timeline: ${formData.timeline || "Not specified"}`,
      "",
      "Project Description:",
      formData.description || "None",
    ];

    return { subject, body: bodyLines.join("\n") };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEmailPayload();

    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setLastMailtoUrl(mailtoUrl);
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const openGmailCompose = () => {
    const { subject, body } = buildEmailPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONTACT_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-[#F8F8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#657C91] font-bold">
              Request an Estimate
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17283C] tracking-tight">
              Let&apos;s Bring Your Project to Life.
            </h2>
            <p className="text-sm sm:text-base text-[#252B32]/80 leading-relaxed">
              Planning a renovation, construction project, or property
              improvement? Tell us about your plans and connect with 614 OHIO
              SOLUTIONS LLC.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-4 p-4 rounded-xl bg-white border arch-line hover:border-[#17283C] transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#17283C] text-white flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#657C91] font-bold">
                    Phone
                  </p>
                  <p className="text-sm font-bold text-[#17283C]">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-4 p-4 rounded-xl bg-white border arch-line hover:border-[#17283C] transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#17283C] text-white flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#657C91] font-bold">
                    Email
                  </p>
                  <p className="text-sm font-bold text-[#17283C]">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white border arch-line">
                <div className="w-10 h-10 rounded-lg bg-[#17283C] text-white flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#657C91] font-bold">
                    Address
                  </p>
                  <p className="text-sm font-semibold text-[#17283C]">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#17283C] text-white text-sm font-bold hover:bg-[#657C91] transition-colors mt-1"
              >
                <FacebookIcon size={17} />
                {CONTACT_INFO.facebookLabel}
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border arch-line shadow-card p-6 sm:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#D9DDE0] text-[#17283C] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#17283C]">
                    Estimate Draft Prepared
                  </h3>
                  <p className="text-sm text-[#252B32]/75 max-w-md mx-auto">
                    No backend is required — your inquiry details are formatted
                    for{" "}
                    <strong className="text-[#17283C]">
                      {CONTACT_INFO.email}
                    </strong>
                    . Use the buttons below if your email client did not open:
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {lastMailtoUrl && (
                      <a
                        href={lastMailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#17283C] text-white text-sm font-bold hover:bg-[#657C91]"
                      >
                        <Mail size={16} />
                        Open Default Mail App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={openGmailCompose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F8F8F5] border arch-line text-[#17283C] text-sm font-bold hover:bg-[#D9DDE0]"
                    >
                      <ExternalLink size={16} />
                      Open in Gmail
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-5 py-2 rounded-xl border border-[#17283C]/30 text-xs uppercase tracking-wider font-bold text-[#17283C]"
                  >
                    Edit / New Estimate
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#17283C] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F8F5] border arch-line text-sm focus:outline-none focus:border-[#17283C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#17283C] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F8F5] border arch-line text-sm focus:outline-none focus:border-[#17283C]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#17283C] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="380-000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F8F5] border arch-line text-sm focus:outline-none focus:border-[#17283C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#17283C] mb-1.5">
                        Property Location *
                      </label>
                      <input
                        type="text"
                        name="propertyLocation"
                        required
                        value={formData.propertyLocation}
                        onChange={handleChange}
                        placeholder="Columbus / Galloway, OH"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F8F5] border arch-line text-sm focus:outline-none focus:border-[#17283C]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#17283C] mb-1.5">
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F8F5] border arch-line text-sm focus:outline-none focus:border-[#17283C]"
                      >
                        <option value="">Select a project type</option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#17283C] mb-1.5">
                        Estimated Project Timeline
                      </label>
                      <input
                        type="text"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        placeholder="e.g. Next month, Spring, Flexible"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F8F5] border arch-line text-sm focus:outline-none focus:border-[#17283C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#17283C] mb-1.5">
                      Project Description *
                    </label>
                    <textarea
                      name="description"
                      required
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Share details about your remodel, construction scope, or property inquiry..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F8F5] border arch-line text-sm focus:outline-none focus:border-[#17283C] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#17283C] text-white text-sm font-bold hover:bg-[#657C91] transition-colors shadow-soft"
                  >
                    Request My Estimate
                  </button>
                  <p className="text-xs text-center text-[#252B32]/65">
                    Frontend-ready form: opens your email app pre-filled to{" "}
                    {CONTACT_INFO.email}.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EstimateSection;