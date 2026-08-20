import HotelTheme from "@/themes/hotel/HotelTheme";

export default function Home() {
  const hotelData = {
    id: "secret-hotel",
    name: "SECRET HOTEL",
    tagline: "Şişli'nin Kalbinde Konfor ve Huzurlu Konaklama",
    address: "Ergenekon, Dolapdere Cd. No:104, 34375 Şişli/İstanbul, Türkiye",
    phone: "0 552 736 13 13",
    email: "secretotelsisli@gmail.com",
    whatsapp: "905527361313",
    themeConfig: {
      primaryColor: "#0F172A",
      accentColor: "#D97706"
    },
    features: {
      hasBooking: true,
      hasSpa: true,
      hasDining: true
    }
  };

  return <HotelTheme clientData={hotelData} />;
}

