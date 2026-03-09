import { Button } from "@/components/ui/button";
import Link from "next/link";

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-6 w-6"
  >
    <path d="M16.75 13.96c.25.13.43.2.5.33.08.14.12.3.12.55 0 .4-.1.78-.33 1.15-.22.37-.5.7-.84 1-.33.3-.7.54-1.1.7-.4.18-.83.27-1.28.27-.9 0-1.76-.23-2.56-.7s-1.45-1.1-1.9-1.83c-.45-.7-.7-1.47-.7-2.28 0-.8.24-1.55.7-2.25.47-.7 1.08-1.25 1.8-1.63s1.5-.57 2.3-.57c.6 0 1.18.1 1.7.32.5.2.9.5 1.25.82.3.3.55.65.7 1 .15.38.22.76.22 1.15 0 .4-.07.78-.2 1.13s-.3.66-.52.92c-.2.28-.42.5-.67.65zm-6.2-1.9c0 .54.12 1.04.38 1.5.25.46.6.85 1.02 1.16.42.3 1.88.92 2.9-.2.2-.23.3-.5.3-.82 0-.2-.05-.37-.14-.5-.1-.13-.23-.23-.4-.3-.17-.08-.37-.14-.58-.18-.2-.04-.4-.06-.57-.06-.4 0-.8.07-1.15.22-.35.15-.65.35-.85.6zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/>
  </svg>
);


export function WhatsAppButton() {
  const phoneNumber = "+9779800000000"; // Replace with actual phone number
  const message = "Hello! I'd like to ask about booking a slot.";
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

  return (
    <Button
      asChild
      size="icon"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg z-50"
      aria-label="Chat on WhatsApp"
    >
      <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
      </Link>
    </Button>
  );
}
