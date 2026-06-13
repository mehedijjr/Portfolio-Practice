import cocoCola from "../assets/Coca-Cola_logo.svg";
import cocoCola2 from "../assets/Coca-Cola_logo.svg";
import cocoCola3 from "../assets/Coca-Cola_logo.svg";
import adobe from "../assets/Adobe_Corporate_logo.svg";
import adobe2 from "../assets/Adobe_Corporate_logo.svg";
import adobe3 from "../assets/Adobe_Corporate_logo.svg";

export const Partners = () => {
  const partners = [
    { name: "cococola", img: cocoCola },
    { name: "cococola2", img: cocoCola2 },
    { name: "cococola3", img: cocoCola3 },
    { name: "adobe", img: adobe },
    { name: "adobe2", img: adobe2 },
    { name: "adobe3", img: adobe3 },
  ];

  const dublicatedPartners = [...partners, ...partners];
  return (
    <div className="mt-20 relative overflow-hidden bg-white py-12">
      <div className="flex animate-marquee whitespace-nowrap overflow-x-hidden">
        {dublicatedPartners.map((partner, i) => (
          <img
            key={i}
            src={partner.img}
            alt={partner.name}
            className="h-8 mx-6 object-contain min-w-[120px] hover:scale-110 transition-transform duration-200 opacity-50 hover:opacity-100"
          />
        ))}
        {dublicatedPartners.map((partner, index) => (
          <img
            key={`dublicate-${index}`}
            src={partner.img}
            alt={partner.name}
            className="h-8 mx-6 object-contain min-w-[120px] hover:scale-110 transition-transform duration-200 opacity-50 hover:opacity-100"
          />
        ))}
      </div>
    </div>
  );
};
