import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiceWorksService {
  constructor() {}

  services: any[] = [
    {
      id: 1,
      img_ulr: 'images/reWall-4.jpg',
      title_name: 're wall',
      paragraph:
        'Trusted experts in vertical RE walls using concrete facia and soil reinforcement for stable structures.',
      router_link_url: '/services/re-walls',
    },
    {
      id: 2,
      img_ulr: 'images/slop-protection-3.jpg',
      title_name: 'Slope Protection',
      paragraph:
        'Slope protection solutions that prevent erosion and landslides using geosynthetics and drainage systems.',
      router_link_url: '/services/slop-protection',
    },
    {
      id: 3,
      img_ulr: 'images/ground.jpg',
      title_name: 'Ground Improvement',
      paragraph:
        'Geocell-based ground improvement systems to strengthen weak soils and ensure load stability.',
      router_link_url: '/services/ground-improvement',
    },
    {
      id: 4,
      img_ulr: 'images/crash1.jpg',
      title_name: 'Crash Barrier',
      paragraph:
        'High-quality W-beam and Thrie-beam crash barriers for impact absorption and road safety.',
      router_link_url: '/services/crash-barrier',
    },
    {
      id: 5,
      img_ulr: 'images/gabion-2.jpg',
      title_name: 'Gabion',
      paragraph:
        'Flexible and eco-friendly gabion structures ideal for riverbanks, culverts, and highway slopes.',
      router_link_url: '/services/gabion-wall',
    },
  ];

  product: object[] = [
    {
      id: 1,
      img_ulr: 'images/geo-textile.jpg',
      title_name: 'geo-textile',
      paragraph:
        'Nonwoven geotextiles made from synthetic fibers using needle-punching or thermal bonding, providing separation, filtration, and protection in infrastructure, drainage, and soil stabilization projects.',
      router_link_url: '/products/geo-textile',
    },
    {
      id: 2,
      img_ulr: 'images/paraweb.webp',
      title_name: 'paraweb',
      paragraph:
        'High-strength geostrips made of polyester yarns with protective polyethylene coating, offering excellent resistance to chemicals and ideal for reinforced earth systems in harsh and demanding environments.',
      router_link_url: '/products/paraweb',
    },
    {
      id: 3,
      img_ulr: 'images/epdm-pad.jpg',
      title_name: 'EPDM pad',
      paragraph:
        'EPDM is a synthetic rubber known for superior resistance to UV rays, ozone, weathering, and chemicals, widely used in sealing, vibration isolation, roofing, and other industrial applications.',
      router_link_url: '/products/epdmpad',
    },
    {
      id: 4,
      img_ulr: 'images/geo-cell.webp',
      title_name: 'geo-cell',
      paragraph:
        'Three-dimensional honeycomb structures made from polymer strips, used to reinforce weak soils, control erosion, and provide load distribution on slopes, roads, and low-CBR soil surfaces.',
      router_link_url: '/products/geo-cell',
    },
  ];

  getServices() {
    return this.services;
  }

  getProducts() {
    return this.product;
  }
}
