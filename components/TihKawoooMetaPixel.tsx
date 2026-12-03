import FacebookPixel from "@/components/FacebookPixel";

const SHOP_FB_PIXEL_ID =
  process.env.NEXT_PUBLIC_SHOP_FB_PIXEL_ID ?? "1019310361225555";

export default function TihKawoooMetaPixel() {
  return <FacebookPixel pixelId={SHOP_FB_PIXEL_ID} />;
}
