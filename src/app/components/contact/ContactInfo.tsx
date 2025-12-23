import { Phone, Mail, MapPin } from "lucide-react";

const circleSTyle =
  "bg-primary w-13 h-13 max-lg:w-10 max-lg:h-10 rounded-full flex items-center justify-center absolute -left-7 max-lg:-left-6";

const ContactInfo = () => {
  return (
    <div>
      <div className="border-l-3 border-primary">
        <div className="relative pl-8 pb-10 max-lg:pb-4">
          <h4 className="text-secondary font-roboto">Office Location</h4>
          <p className="max-w-70 max-lg:text-sm">
            C-1, Focal Point, Mubarikpur, Dera Bassi, Distt. Mohali,
            Punjab-140201
          </p>
          <div className={`${circleSTyle} top-0`}>
            <MapPin size={28} className="contact-circleIcon" />
          </div>
        </div>
        <div className="relative pl-8 pb-10 max-lg:pb-4">
          <h4 className="text-secondary font-roboto">Phone Number</h4>
          <a href="tel:+11234567890">
            <span className="max-lg:text-sm">6909403944</span>
          </a>

          <div className={`${circleSTyle} top-0`}>
            <Phone size={28} className="contact-circleIcon" />
          </div>
        </div>
        <div className="relative pl-8">
          <h4 className="text-secondary font-roboto">Email Address</h4>
          <a href="mailto:support@aquasafe.com">
            <span className="max-lg:text-sm">contact@aquasafe.com</span>
          </a>
          <div className={`${circleSTyle} top-1 max-lg:top-4`}>
            <Mail size={28} className="contact-circleIcon" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
