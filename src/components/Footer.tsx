export default function Footer() {
  const footerSections = [
    {
      title: "Shop and Learn",
      links: ["Store", "Mac", "iPad", "iPhone", "Watch", "AirPods", "TV & Home", "AirTag", "Accessories", "Gift Cards"]
    },
    {
      title: "Apple Wallet",
      links: ["Wallet", "Apple Pay"]
    },
    {
      title: "Account",
      links: ["Manage Your Apple ID", "Apple Store Account", "iCloud.com"]
    },
    {
      title: "Entertainment",
      links: ["Apple One", "Apple TV+", "Apple Music", "Apple Arcade", "Apple Podcasts", "Apple Books", "App Store"]
    },
    {
      title: "Apple Store",
      links: ["Find a Store", "Genius Bar", "Today at Apple", "Apple Camp", "Apple Store App", "Certified Refurbished", "Financing", "Apple Trade In", "Order Status", "Shopping Help"]
    },
    {
      title: "For Business",
      links: ["Apple and Business", "Shop for Business"]
    },
    {
      title: "For Education",
      links: ["Apple and Education", "Shop for Education", "Shop for University"]
    },
    {
      title: "Apple Values",
      links: ["Accessibility", "Education", "Environment", "Privacy", "Supply Chain"]
    },
    {
      title: "About Apple",
      links: ["Newsroom", "Apple Leadership", "Career Opportunities", "Investors", "Ethics & Compliance", "Events", "Contact Apple"]
    }
  ];

  return (
    <footer className="bg-[#f5f5f7] pt-12 pb-8 px-4" id="main-footer">
      <div className="max-w-[1024px] mx-auto">
        <div className="text-[12px] text-[#86868b] border-b border-[#d2d2d7] pb-4 mb-6 leading-relaxed">
          <p className="mb-4">
            1. Trade-in values will vary based on the condition, year and configuration of your eligible trade-in device. Not all devices are eligible for credit. You must be at least 18 years old to be eligible to trade in for credit or for an Apple Gift Card. Trade-in value may be applied towards qualifying new device purchase, or added to an Apple Gift Card. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made. Sales tax may be assessed on full value of a new device purchase. In-store trade-in requires presentation of a valid photo ID (local law may require saving this information). Offer may not be available in all stores, and may vary between in-store and online trade-in. Some stores may have additional requirements. Apple or its trade-in partners reserve the right to refuse or limit quantity of any trade-in transaction for any reason. More details are available from Apple's trade-in partner for trade-in and recycling of eligible devices. Restrictions and limitations may apply.
          </p>
          <p>
            A subscription is required for Apple TV+.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {footerSections.map((section) => (
            <div key={section.title} id={`footer-col-${section.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <h3 className="text-[12px] font-semibold text-[#1d1d1f] mb-2">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[12px] text-[#424245] hover:underline transition-all">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-[12px] text-[#86868b] border-t border-[#d2d2d7] pt-4">
          <p className="mb-4">More ways to shop: <a href="#" className="text-[#06c] underline">Find an Apple Store</a> or <a href="#" className="text-[#06c] underline">other retailer</a> near you. Or call 000800 040 1966.</p>
          <div className="md:flex md:justify-between pt-4">
            <p>Copyright © 2026 Apple Inc. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-4 mt-2 md:mt-0">
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Terms of Use</a></li>
              <li><a href="#" className="hover:underline">Sales Policy</a></li>
              <li><a href="#" className="hover:underline">Legal</a></li>
              <li><a href="#" className="hover:underline">Site Map</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
