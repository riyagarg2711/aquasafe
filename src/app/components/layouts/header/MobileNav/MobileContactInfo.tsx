import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

function MobileContactInfo() {
  return (
    <div className="text-sm pt-10">
      <a href="tel:+11234567890" className="flex gap-2 mb-2">
        <Phone size={18} />
        <span>+91 123456789</span>
      </a>
      <a href="mailto:support@aquasafe.com" className="flex gap-2 mb-2">
        <Mail size={18} />
        <span>support@aquasafe.com</span>
      </a>
      <address className="not-italic pt-2 relative pl-6 hover:text-secondary">
        <MapPin size={20} className="absolute top-[12px] left-0" />
        <a
          href="https://www.google.com/maps?q=C-1,+Focal+Point,+Mubarikpur,+Dera+Bassi,+Mohali,+Punjab+140201"
          target="_blank"
          rel="noopener noreferrer"
        >
          C-1, Focal Point, Mubarikpur, <br />
          Dera Bassi, Distt. Mohali, <br />
          Punjab-140201
        </a>
      </address>
    </div>
  );
}

export default MobileContactInfo;
