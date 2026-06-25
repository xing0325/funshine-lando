import { asset } from "@/lib/base";
import { CONTACT } from "@/lib/content";

export function CustomerService() {
  return (
    <a
      href="#touch"
      aria-label="专属客服"
      className="fixed bottom-6 right-6 z-[110] flex h-14 w-14 items-center justify-center rounded-full bg-ln-lime shadow-lg ring-1 ring-ln-olive/15 transition-transform hover:scale-105"
    >
      <img src={asset(CONTACT.kefu)} alt="" className="h-7 w-7 object-contain" />
    </a>
  );
}
