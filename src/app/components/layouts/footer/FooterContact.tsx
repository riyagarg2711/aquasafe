import { Phone, Mail, MapPin } from "lucide-react";

const FooterContact = () => {
  return (
    <div className="md:w-1/2 lg:w-1/4">
      <h2 className="text-xl lg:text-2xl font-roboto">Information</h2>
      <div className="gradient50 w-12 h-1 rounded"></div>
      <a
        href="tel:+11234567890"
        className="flex gap-2 items-center pt-4 link-hover"
      >
        <Phone size={18} />
        <span>+91 123456789</span>
      </a>
      <a
        href="mailto:support@aquasafe.com"
        className="flex gap-2 items-center pt-2 link-hover"
      >
        <Mail size={18} />
        <span>support@aquasafe.com</span>
      </a>
      <address className="not-italic pt-2 relative pl-6 link-hover">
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
};

export default FooterContact;
