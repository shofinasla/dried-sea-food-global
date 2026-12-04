import { useState } from 'react';
import { 
  Plane, 
  Ship, 
  CheckCircle2, 
  Clock, 
  Globe2, 
  ArrowRight
} from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { trackMetaEvent } from '../utils/analytics';

interface GlobalShippingCalculatorProps {
  onBookInquiry?: (bookingDetails: {
    origin: string;
    destination: string;
    weight: number;
    courierName: string;
    estimatedPriceUSD: number;
  }) => void;
}

function CourierLogo({ logoUrl, brand, name }: { logoUrl?: string; brand: string; name: string }) {
  const [imgError, setImgError] = useState(false);

  const isFedEx = brand.toLowerCase().includes('fedex') || (logoUrl ? logoUrl.toLowerCase().includes('fedex') : false);

  if (!imgError && logoUrl) {
    return (
      <div className="h-10 sm:h-12 flex items-center justify-start">
        <img
          src={logoUrl}
          alt={name}
          onError={() => setImgError(true)}
          className={`h-8 sm:h-10 w-auto max-w-[130px] sm:max-w-[150px] object-contain ${
            isFedEx ? 'drop-shadow-[0_2px_5px_rgba(0,0,0,0.22)]' : 'drop-shadow-2xs'
          }`}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  if (isFedEx) {
    return (
      <div className="text-2xl sm:text-3xl font-black tracking-tighter">
        <span className="text-[#4D148C]">Fed</span>
        <span className="text-[#FF6200]">Ex</span>
      </div>
    );
  }

  if (brand.toLowerCase().includes('dhl')) {
    return (
      <div className="text-2xl sm:text-3xl font-black italic tracking-wider text-[#d40511]">
        DHL
      </div>
    );
  }

  return (
    <div className="text-xl sm:text-2xl font-black uppercase tracking-wider text-slate-900">
      {brand}
    </div>
  );
}

export default function GlobalShippingCalculator({ onBookInquiry: _onBookInquiry }: GlobalShippingCalculatorProps) {
  const { ui } = useTranslation();
  const [selectedCourier] = useState<string>('dhl');

  const courierPartners = [
    {
      id: 'dhl',
      name: 'DHL Express Worldwide',
      brand: 'DHL',
      serviceType: ui.shipping.dhlService,
      transitTime: ui.shipping.dhlTransit,
      reach: ui.shipping.dhlReach,
      logoUrl: '/images/logos/dhl.svg',
      tagline: ui.shipping.dhlTagline,
      features: ui.shipping.dhlFeatures
    },
    {
      id: 'fedex',
      name: 'FedEx International Priority',
      brand: 'FedEx',
      serviceType: ui.shipping.fedexService,
      transitTime: ui.shipping.fedexTransit,
      reach: ui.shipping.fedexReach,
      logoUrl: '/images/logos/fedex.png',
      tagline: ui.shipping.fedexTagline,
      features: ui.shipping.fedexFeatures
    }
  ];

  return (
    <section id="kalkulator" className="py-8 sm:py-12 bg-white border-b border-slate-200 text-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-2.5 shadow-2xs">
            <Globe2 className="w-3.5 h-3.5 text-[#009bb3]" />
            <span>{ui.shipping.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight uppercase font-sans">
            {ui.shipping.title}
          </h2>
          <p className="mt-2 text-slate-600 text-xs sm:text-sm leading-relaxed">
            {ui.shipping.subtitle}
          </p>
        </div>

        {/* Courier Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto mb-8 sm:mb-10">
          {courierPartners.map((courier) => (
            <div
              key={courier.id}
              className={`rounded-3xl border-2 p-5 sm:p-7 transition-all duration-300 shadow-2xs hover:shadow-lg flex flex-col justify-between relative group ${
                selectedCourier === courier.id 
                  ? 'border-[#009bb3] bg-teal-50/20' 
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div>
                
                {/* Header: Logo on Top, Title & Subtitle Below (No dark background box) */}
                <div className="pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <CourierLogo
                      logoUrl={courier.logoUrl}
                      brand={courier.brand}
                      name={courier.name}
                    />
                    
                    <span className="p-2 rounded-xl bg-teal-50 text-[#009bb3] shrink-0 border border-teal-100/80">
                      <Plane className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-black text-slate-900 text-lg sm:text-xl leading-tight">
                      {courier.name}
                    </h3>
                    <span className="text-xs text-[#009bb3] font-semibold block mt-1">
                      {courier.serviceType}
                    </span>
                  </div>
                </div>

                {/* Key Metrics: Transit Time & Reach */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-5">
                  <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-1.5 text-slate-500 text-[11px] font-medium mb-1">
                      <Clock className="w-3.5 h-3.5 text-[#009bb3]" />
                      <span>{ui.shipping.transitTime}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-black text-slate-900 block">
                      {courier.transitTime}
                    </span>
                  </div>

                  <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-1.5 text-slate-500 text-[11px] font-medium mb-1">
                      <Globe2 className="w-3.5 h-3.5 text-[#009bb3]" />
                      <span>{ui.shipping.globalReach}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-black text-slate-900 block">
                      {courier.reach}
                    </span>
                  </div>
                </div>

                {/* Tagline Description */}
                <p className="text-xs text-slate-600 mb-5 leading-relaxed bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  {courier.tagline}
                </p>

                {/* Feature Bullet Points */}
                <div className="space-y-2 mb-5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-2">
                    {ui.shipping.keyServiceLabel}
                  </span>
                  {courier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#009bb3] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action Button: Book / RFQ */}
              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500">
                  {ui.shipping.doorToDoor}
                </span>
                
                <a
                  href="#kontak"
                  id={`btn-select-courier-${courier.id}`}
                  onClick={() => {
                    trackMetaEvent('Contact', {
                      content_name: `Courier Inquiry - ${courier.name}`,
                      content_category: 'Freight Calculator',
                      contact_channel: 'Shipping Calculator'
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#009bb3] hover:bg-[#0d8a9e] text-white text-xs font-bold transition-all shadow-2xs hover:shadow-xs cursor-pointer group"
                >
                  <span>{ui.shipping.inquireCourier}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Ocean Freight Notice / Container Shipping */}
        <div className="p-4 sm:p-6 rounded-3xl bg-slate-50 border border-slate-200 max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left rtl:sm:text-right">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#009bb3] shrink-0">
              <Ship className="w-5 h-5 text-[#009bb3]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                {ui.shipping.oceanTitle}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {ui.shipping.oceanDesc}
              </p>
            </div>
          </div>

          <a
            href="#kontak"
            id="btn-ocean-freight-inquiry"
            onClick={() => {
              trackMetaEvent('Contact', {
                content_name: 'FCL / LCL Container Consultation',
                content_category: 'Ocean Freight',
                contact_channel: 'Shipping Calculator'
              });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 text-xs font-bold transition-all shadow-2xs shrink-0 cursor-pointer"
          >
            <span>{ui.shipping.oceanCta}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#009bb3] rtl:rotate-180" />
          </a>
        </div>

      </div>
    </section>
  );
}
