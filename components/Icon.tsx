import {
  Activity, Bone, CalendarCheck, ClipboardList, Droplets, Dumbbell, Footprints, HandHelping, HeartHandshake,
  HeartPulse, House, MapPin, Phone, ShieldCheck, Stethoscope, Syringe, Users, type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  activity: Activity, bone: Bone, calendar: CalendarCheck, clipboard: ClipboardList,
  dumbbell: Dumbbell, footprints: Footprints, heart: HeartHandshake, home: House,
  map: MapPin, phone: Phone, shield: ShieldCheck, stethoscope: Stethoscope, users: Users,
  nurse: HeartPulse, gda: HandHelping, catheter: Droplets, ryles: Syringe,
};

export default function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const Cmp = ICONS[name] ?? Stethoscope;
  return <Cmp aria-hidden="true" className={className} />;
}
