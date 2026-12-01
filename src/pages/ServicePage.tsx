import { useLocation } from "react-router-dom";
import ServiceLanding from "@/src/components/ServiceLanding";
import { SERVICES } from "@/src/content/services";
import { normalizePath } from "@/src/seo/routes";
import NotFound from "./NotFound";

/** Every single-service page, English and Arabic, from src/content/services.ts. */
export default function ServicePage() {
  const path = normalizePath(useLocation().pathname);
  const content = SERVICES[path];
  return content ? <ServiceLanding path={path} content={content} /> : <NotFound />;
}
