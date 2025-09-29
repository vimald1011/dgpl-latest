import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContactComponent } from '../../components/contact/contact.component';
import { FooterSectionComponent } from '../../components/footer-section/footer-section.component';
import { NavAllComponent } from '../nav-all/nav-all.component';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

declare var bootstrap: any;

@Component({
  selector: 'app-service-layout',
  imports: [
    ContactComponent,
    FooterSectionComponent,
    NavAllComponent,
    CommonModule,
  ],
  templateUrl: './service-layout.component.html',
  styleUrl: './service-layout.component.css',
})
export class ServiceLayoutComponent implements OnInit, AfterViewInit {
  serviceType: string = '';
  heading: string = '';
  description: string = '';
  longDescription: SafeHtml = '';
  images: { image_url: string }[] = [];

  constructor(private route: ActivatedRoute, private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.serviceType = params.get('serviceType') || '';
      this.loadServiceData();
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      const carouselElement = document.querySelector('#demo');
      if (carouselElement) {
        new bootstrap.Carousel(carouselElement);
      }
    }, 0);
  }

  loadServiceData(): void {
    if (this.serviceType === 're-walls') {
      this.heading = 'RE Wall';
      this.description =
        'We specialize in design and erection of RE walls for highways and infrastructure projects.';
      const rawLongDescription = `<p>
    At <u><span class="fw-bold">Dwarika Geosynthetics Pvt. Ltd.</span></u>, we specialize in the design and construction
    of <span class="fw-bold">Reinforced Earth Walls (RE-Walls)</span>, offering smart,
    space-saving solutions for both urban and industrial infrastructure needs. Our RE-Wall systems are ideal for
    locations
    with limited working space, such as highway interchanges, flyovers, metro stations, mining sites, and bridge
    abutments,
    where conventional retaining methods are impractical or cost-prohibitive.</p>
<p>

    Our RE-Walls are engineered using high-strength <span class="fw-bold">polymeric soil reinforcement strips</span> in
    combination with <span class="fw-bold">precast concrete facing panels</span> , creating a stable and durable structure that supports
    heavy loads and harsh environmental
    conditions.
    These walls are designed to retain soil efficiently while accommodating vertical or near-vertical slopes, making
    them
    perfect for densely populated or geotechnically sensitive areas.
</p>
<p>
    We use advanced materials and proven geotechnical engineering practices to ensure long-term stability, corrosion
    resistance, and structural integrity. Our systems can be tailored for a wide range of applications, including:</p>

<ul>
    <li><span class="fw-bold">Retaining walls</span> for highways and rail corridors</li>
    <li><span class="fw-bold">Abutment walls</span> for bridges and flyovers</li>
    <li><span class="fw-bold">Crusher walls</span> and <span class="fw-bold">hopper walls</span> in mining zones</li>
    <li><span class="fw-bold">Wing walls</span>  in urban and infrastructure projects</li>
</ul>
<p>
    Each RE-Wall project is backed by rigorous design analysis, quality-controlled construction processes, and adherence
    to
    industry standards. We also offer custom <span class="fw-bold">polymer-to-concrete connections</span> for improved performance in corrosive
    environments, such as areas exposed to de-icing salts or aggressive backfill materials.
</p>
<p>
    Whether your project demands high structural performance, fast construction timelines, or environmental resilience,
    <span class="fw-bold">Dwarika Geosynthetics Pvt. Ltd.</span>’s RE-Wall solutions deliver exceptional results with a focus on safety, economy, and
    sustainability.
</p>`;
      this.longDescription =
        this.sanitizer.bypassSecurityTrustHtml(rawLongDescription);
      this.images = [
        { image_url: 'images/reWall-1.jpg' },
        { image_url: 'images/reWall-2.jpg' },
        { image_url: 'images/reWall-3.jpg' },
      ];
    } else if (this.serviceType === 'slop-protection') {
      this.heading = 'Slop Protection';
      this.description =
        'We provide reliable slop protection solutions using geosynthetics and concrete structures.';
      const rawLongDescription = `<p>
    At <strong>Dwarika Geosynthetics Pvt. Ltd.</strong>, we offer reliable and technically advanced <strong>slope
        protection systems</strong> to prevent
    erosion, landslides, and slope instability in both natural and man-made environments. Our engineered solutions are
    designed to protect infrastructure, preserve landscapes, and ensure long-term slope stability in roadways, railway
    embankments, riverbanks, and hill cuttings.Our slope protection methods combine <strong>geosynthetics,
        vegetation-based stabilization, erosion control mats, rock bolting,</strong>
    and <strong>drainage solutions</strong>, depending on the project requirement and site condition. These systems
    reduce surface runoff,
    reinforce the soil, and effectively control both surface and deep-seated movements.</p>
<p>Key benefits of our slope protection systems include:</p>
<ul>
    <li>Increased <strong>slope stability</strong> and reduced risk of failure</li>
    <li>Protection against <strong>soil erosion and water-induced degradation</strong></li>
    <li>Custom-designed solutions for varying <strong>geological and climatic conditions</strong></li>
    <li>Environmentally sustainable with <strong>green vegetative cover options</strong></li>
    <li>Long service life with <strong>low maintenance requirements</strong></li>
</ul>
<p>Our team ensures that every solution is tailor-made through site surveys, slope analysis, and advanced geotechnical
    assessments. Whether you're working on national highway embankments, infrastructure cuttings, or mining slopes,
    <strong> Dwarika
        Geosynthetics Pvt. Ltd.</strong> delivers trusted and high-performance slope protection systems built for
    safety, durability, and
    environmental harmony.
</p>`;
      this.longDescription =
        this.sanitizer.bypassSecurityTrustHtml(rawLongDescription);
      this.images = [
        { image_url: 'images/slop-protection.jpg' },
        { image_url: 'images/slop-protection-2.jpg' },
        { image_url: 'images/slop-protection-3.jpg' },
      ];
    } else if (this.serviceType === 'ground-improvement') {
      this.heading = 'ground improvement';
      this.description =
        'We provide reliable ground-improvement solutions using geosynthetics and concrete structures.';
      const rawLongDescription = `<p>At<strong>Dwarika Geosynthetics Pvt. Ltd.</strong> , we deliver innovative and cost-effective<strong>ground
        improvement solutions</strong> that enhance
    the load-bearing capacity, stability, and performance of weak or problematic soils. Our advanced techniques enable
    safe
    and efficient construction even on challenging terrains, soft subgrades, or reclaimed land.
    A key component of our ground improvement system is the use of <strong>Geocell technology</strong>—a
    three-dimensional, honeycomb-like
    cellular confinement system that significantly improves the strength and stiffness of subsoil. These geocells
    distribute
    loads evenly, prevent lateral movement of infill material, and reduce settlement, making them ideal for foundations,
    embankments, working platforms, and pavement base layers.</p>
<p>Benefits of Geocell-based ground improvement:</p>
<ul>
    <li><strong>Superior load distribution</strong> and subgrade stabilization</li>
    <li>Ideal for <strong>low CBR soil conditions</strong></li>
    <li>Reduces aggregate usage and <strong>overall project cost</strong></li>
    <li>Enhances <strong>erosion resistance</strong> on slopes and channels</li>
    <li>Quick installation with <strong>minimal site disruption</strong></li>
</ul>
<p>Applications include:</p>
<ul>
    <li>Road and railway embankment stabilization</li>
    <li>Reinforcement under paved and unpaved roads</li>
    <li>Oil & gas and industrial yard flooring</li>
    <li>Foundations for solar power plants and storage areas</li>
    <li>Retaining structures and slope surface protection</li>
</ul>
<p>With a combination of<strong>geotechnical expertise, high-quality materials</strong> , and <strong>on-site execution
        capabilities, Dwarika
        Geosynthetics Pvt. Ltd.</strong> ensures reliable and sustainable ground improvement for infrastructure projects
    across India.</p>`;
      this.longDescription =
        this.sanitizer.bypassSecurityTrustHtml(rawLongDescription);
      this.images = [
        { image_url: 'images/geo-cell.webp' },
        { image_url: 'images/geo-cell-2.webp' },
        { image_url: 'images/geo-cell-3.jpg' },
      ];
    } else if (this.serviceType === 'crash-barrier') {
      this.heading = 'crash barrier';
      this.description =
        'We provide reliable crash barrier solutions using geosynthetics and concrete structures.';
      const rawLongDescription = `<p>At<strong>Dwarika Geosynthetics Pvt. Ltd.</strong> , we provide high-performance<strong>crash barrier systems</strong>  that are engineered to enhance
road safety and minimize vehicular damage in the event of accidents. Our solutions are critical in protecting human
lives and infrastructure, especially on highways, bridges, sharp curves, medians, and elevated roads.
We offer a complete range of<strong>metal beam crash barriers</strong> , including both <strong>W-beam</strong> and <strong>Thrie-beam</strong> types, manufactured using
hot-dip galvanized steel for long-term corrosion resistance. Our barriers are designed to absorb and redirect impact
energy, preventing vehicles from veering off the road while reducing the severity of collisions.</p>
<p>Key features of our crash barrier systems include:</p>
<ul>
    <li>Conformity with <strong>IRC, MORTH</strong>, and international safety standards</li>
    <li><strong>Durable construction</strong> for long service life in all weather conditions</li>
    <li>Easy installation and minimal maintenance</li>
    <li>Custom design support based on<strong>site-specific traffic analysis</strong> </li>
    <li>Suitable for <strong>high-speed expressways, flyovers, service roads, and industrial zones</strong></li>
</ul>
<p>
Our experienced team ensures proper<strong>anchoring, alignment</strong> and <strong>end treatments</strong>, providing complete end-to-end
solutions—from supply to installation.
By choosing<strong>Dwarika Geosynthetics Pvt. Ltd.</strong> , you invest in <strong>road safety, reliable protection</strong>, and infrastructure
integrity. Whether for government highway projects or private developments, our crash barrier solutions are trusted
across sectors for performance, precision, and people-first design.</p>`;
      this.longDescription =
        this.sanitizer.bypassSecurityTrustHtml(rawLongDescription);
      this.images = [
        { image_url: 'images/crash1.jpg' },
        { image_url: 'images/crash-2.jpg' },
        { image_url: 'images/crash1.jpg' },
      ];
    } else if (this.serviceType === 'gabion-wall') {
      this.heading = 'gabion wall';
      this.description =
        'We provide reliable gabion wall solutions using geosynthetics and concrete structures.';
      const rawLongDescription = `<p> <strong>Dwarika Geosynthetics Pvt. Ltd.</strong> specializes in the design and construction of durable and
    eco-friendly <strong>gabion wall
        systems</strong> , providing effective solutions for erosion control, slope stabilization, and earth retention
    across a wide
    range
    of civil engineering projects.

    Our <strong>gabion walls</strong> are constructed using high-strength, corrosion-resistant wire mesh baskets filled
    with natural
    stones.
    These flexible structures adapt to ground movement, allow natural drainage, and integrate seamlessly with the
    environment — making them ideal for both functional and aesthetic purposes.</p>

<p>Common applications include:</p>
<ul>
    <li><strong>Retaining walls </strong>for highways, railways, and hill areas</li>
    <li><strong>Riverbank and canal protection</strong></li>
    <li><strong>Bridge abutments and culvert headwalls</strong></li>
    <li><strong>Coastal erosion control structures</strong></li>
    <li><strong>Architectural landscaping</strong> with a natural finish</li>
</ul>
<p>Why choose gabion walls by Dwarika Geosynthetics Pvt. Ltd.?</p>
<ul>
    <li><strong>Cost-effective</strong> and quick to install with minimal equipment</li>
    <li><strong>Permeable structure</strong> prevents water pressure buildup</li>
    <li><strong>Environmentally friendly</strong>, promoting vegetation over time</li>
    <li>High <strong>durability and resistance</strong> against dynamic forces</li>
    <li>Tailor-made design and installation to match site-specific requirements</li>
</ul>
<p>
    Whether you need a long-lasting solution for a river training project or a natural-looking boundary wall for your
    infrastructure development,<strong> Dwarika Geosynthetics Pvt. Ltd.</strong> delivers gabion structures that blend
    strength,
    simplicity,
    and sustainability.</p>`;
      this.longDescription =
        this.sanitizer.bypassSecurityTrustHtml(rawLongDescription);
      this.images = [
        { image_url: 'images/gabion-1.jpg' },
        { image_url: 'images/gabion-2.jpg' },
        { image_url: 'images/gabion-3.jpg' },
      ];
    }
    // Add more services similarly...
  }
}
