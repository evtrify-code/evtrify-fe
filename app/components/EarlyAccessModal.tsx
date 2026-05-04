"use client";

import { useState, useEffect } from "react";
import Image from "next/image";


const FORM_URL =
  "https://docs.google.com/forms/u/0/d/e/1FAIpQLScNhTq60Jip8XQC8YdcCcC9pE4F_xmIAz5D5oL-I7rZdPWg1Q/formResponse";

const USER_TYPES = [
  "A driver looking for charging stations/swap station",
  "A charging station owner",
  "An EV technician",
  "An EV service workshop owner",
  "A fleet owner",
  "A car dealer",
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EarlyAccessModal({ isOpen, onClose, onSuccess }: Props) {
  const [name, setName]           = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [location, setLocation]   = useState("");
  const [userType, setUserType]   = useState(USER_TYPES[0]);
  const [notify, setNotify]       = useState<"yes" | "no">("yes");
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !phone.trim() || !location.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("entry.1692109633", name.trim());
      formData.append("entry.891720819",  email.trim());
      formData.append("entry.400072892",  phone.trim());
      formData.append("entry.988775737",  location.trim());
      // Note: add entry IDs for userType and notify when available
      formData.append("entry.1629027434", userType);
      formData.append("entry.704057858", notify === "yes" ? "Yes" : "No");

      await fetch(FORM_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors",
      });
      setLoading(false);
      onSuccess();
      // reset form
      setName(""); setEmail(""); setPhone(""); setLocation("");
      setUserType(USER_TYPES[0]); setNotify("yes");
    } catch {
      setLoading(false);
      setError("Something went wrong. Please try again.");
    }
  };

  const inputClass =
    "w-full bg-white border border-[#d6d6d6] rounded-lg h-[46px] px-3 text-[#363636] text-sm outline-none focus:ring-2 focus:ring-[#00a95a]";

  const labelClass = "text-white text-[14px] leading-[2.59] block";

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      style={{ backgroundColor: "rgba(44, 44, 44, 0.82)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal card */}
      <div className="bg-white rounded-3xl md:rounded-[30px] w-full max-w-125 md:max-w-301.25 max-h-[95dvh] overflow-y-auto md:overflow-hidden relative scrollbar-hide">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#f0f0f0] hover:bg-[#e0e0e0] flex items-center justify-center text-[#363636] text-lg cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="flex flex-col md:flex-row min-h-150 md:min-h-201.25">

          {/* Left column — scrollable on desktop with hidden scrollbar */}
          <div className="flex flex-col gap-6 md:gap-8 p-6 md:p-13.5 flex-1 md:overflow-y-auto md:max-h-[95dvh] scrollbar-hide">
            <p className="text-[#363636] text-[16px] md:text-[24px] leading-[1.51] max-w-149.5">
              Register to get early access to our incredible features and services designed to power EV mobility
            </p>

            {/* Form panel */}
            <div className="bg-[#005e0b] rounded-3xl p-6 md:p-9 w-full">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">

                {/* Name */}
                <div>
                  <label className={labelClass}>Name</label>
                  <input
                    className={inputClass}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    className={inputClass}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className={labelClass}>Phone No.</label>
                  <input
                    className={inputClass}
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08012345678"
                    required
                  />
                </div>

                {/* Location */}
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    className={inputClass}
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, State"
                    required
                  />
                </div>

                {/* Spacer */}
                <div className="mt-4">
                  {/* Which best describes you */}
                  <p className="text-white text-[18px] md:text-[24px] font-medium leading-[1.9] mb-3">
                    Which best describes you?
                  </p>
                  <div className="relative w-full">
                    <select
                      value={userType}
                      onChange={(e) => setUserType(e.target.value)}
                      className="
                        w-full bg-transparent border border-[#d2d2d2] rounded-[9px]
                        h-14 pl-6 pr-10 text-white text-[13px] md:text-[14px]
                        outline-none appearance-none cursor-pointer
                      "
                    >
                      {USER_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-[#005e0b] text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                    {/* Custom arrow */}
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white text-xs">▼</div>
                  </div>

                  {/* Notification radio */}
                  <div className="mt-8">
                    <p className="text-white text-[13px] md:text-[14px] font-light leading-[1.74] mb-4">
                      Would you like to be notified as we roll out our services for you?
                    </p>
                    <div className="flex gap-8">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="notify"
                          value="yes"
                          checked={notify === "yes"}
                          onChange={() => setNotify("yes")}
                          className="accent-[#00a95a] w-4 h-4"
                        />
                        <span className="text-white text-[16px] font-light">
                          Yes
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="notify"
                          value="no"
                          checked={notify === "no"}
                          onChange={() => setNotify("no")}
                          className="accent-[#00a95a] w-4 h-4"
                        />
                        <span className="text-white text-[16px] font-light">
                          No
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <p className="text-red-300 text-sm mt-1">
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    mt-6 bg-[#00a95a] hover:bg-[#009950] disabled:opacity-60
                    transition-colors text-white font-semibold text-[16px] md:text-[18px]
                    h-13 md:h-15.5 w-full md:w-69.25
                    rounded-full cursor-pointer
                  "
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {loading ? "Submitting…" : "Submit"}
                </button>
              </form>
            </div>
          </div>

          {/* Right column — decorative image (desktop only) */}
          <div className="hidden md:flex flex-col flex-1 relative min-h-201.25 bg-white rounded-r-[30px] overflow-hidden">
            {/* Green rounded rect backdrop */}
            <div className="absolute top-17.5 left-1/2 -translate-x-1/2 w-[90%] h-95.5 bg-[#00a95a] rounded-[38px]" />
            {/* EV station photo */}
            <div className="absolute top-0 left-0 right-0 h-156.5">
              <Image
                src="/landing/form-img.svg"
                alt="EV Charging Station"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
