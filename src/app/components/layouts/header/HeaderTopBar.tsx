import { Phone, Mail, MapPin } from "lucide-react";

const HeaderTopBar = () => {
  return (
    <div className="bg-primary py-2 font-poppins text-base text-white max-lg:text-sm max-md:hidden">
      <div className="container flex justify-between">
        <address className="not-italic flex gap-2 items-center link-hover">
          <MapPin size={20} />
          <a
            href="https://www.google.com/maps?q=C-1,+Focal+Point,+Mubarikpur,+Dera+Bassi,+Mohali,+Punjab+140201"
            target="_blank"
            rel="noopener noreferrer"
          >
            C-1, Focal Point, Mubarikpur, Dera Bassi, Distt. Mohali,
            Punjab-140201
          </a>
        </address>
        <div className="flex items-center max-lg:gap-2 gap-4">
          <a
            href="mailto:support@aquasafe.com"
            className="flex gap-2 items-center link-hover"
          >
            <Mail size={18} />
            <span>support@aquasafe.com</span>
          </a>
          |
          <a
            href="tel:+11234567890"
            className="flex gap-2 items-center link-hover "
          >
            <Phone size={18} />
            <span>+91 123456789</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeaderTopBar;
