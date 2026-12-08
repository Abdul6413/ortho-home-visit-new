import TrackedLink from "./TrackedLink";
import WhatsAppIcon from "./WhatsAppIcon";
import { BOOKING_MESSAGE, siteConfig, telHref, whatsappHref } from "@/lib/site-config";

type Props = { location: string; label?: string; className?: string; message?: string };

/**
 * "Book a Home Visit" opens WhatsApp with a ready-to-send message, so a booking always reaches us
 * (no form server needed). If no WhatsApp number is set it falls back to a phone call.
 */
export default function BookButton({ location, label = "Book a Home Visit", className = "btn btn-primary", message }: Props) {
  const href = siteConfig.whatsapp ? whatsappHref(message ?? BOOKING_MESSAGE) : telHref();
  return (
    <TrackedLink href={href} external event="book_home_visit_click" location={location} className={className}>
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </TrackedLink>
  );
}
