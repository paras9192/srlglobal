import { site } from "@/lib/site";
import type { Faq } from "@/lib/seo";

/**
 * Homepage FAQs, shown as an accordion with FAQPage schema. Each answer opens with a direct reply so search
 * engines and AI assistants can quote it. Only state facts SRL can stand behind: no certification, MOQ,
 * investment, monopoly or lead-time claims until SRL confirms them.
 */
export const homeFaqs: Faq[] = [
  {
    q: "What does SRL Global do?",
    a: "SRL Global helps people start their own pharma business. We offer PCD pharma franchise for distributors and marketing companies, and third-party manufacturing for doctors, hospitals, medical stores and new founders who want medicines under their own brand name, made, tested and packed in our factory.",
  },
  {
    q: "How can I start my own pharma business with SRL Global?",
    a: "Message us on WhatsApp with your city, your customers and the products you want to sell. We help you choose products, name your brand and design the packing, share samples and pricing for approval, then manufacture, test and dispatch your order with batch documents.",
  },
  {
    q: "What is the difference between PCD franchise and third-party manufacturing?",
    a: "In a PCD franchise you market a ready range of products in your area and focus on sales. In third-party manufacturing the products carry your own brand name and packing, so you build your own company's brand. Many partners start with one and add the other as they grow.",
  },
  {
    q: "Can a doctor, hospital or medical store launch its own brand of medicines?",
    a: "Yes. Doctors, hospitals, nursing homes and medical stores can launch their own brand with SRL Global. You choose the products and brand name, approve the packing and samples, and we manufacture and test every batch and deliver it ready to sell, with a Certificate of Analysis.",
  },
  {
    q: "What packing options are available for my brand?",
    a: "We pack tablets and capsules in Alu-Alu and blister packs or strips, liquids in PET and glass bottles, and also make respules, oral sprays, softgels and sachets. Every product goes into a printed mono carton with your brand name and artwork, and we help you design the carton.",
  },
  {
    q: "How do I contact SRL Global?",
    a: `Call or WhatsApp SRL Global on ${site.phone}, or fill in the short enquiry form on this website, which opens WhatsApp with your details typed in. Tell us your city, whether you are interested in PCD franchise or your own brand, and the products you have in mind.`,
  },
];

/** Extra FAQs per content page, keyed by slug. Same rules as the homepage FAQs. */
export const pageFaqs: Record<string, Faq[]> = {
  "for-medical-representatives": [
    {
      q: "Can a new medical representative start a pharma marketing company without a factory?",
      a: "Yes. An MR can market an existing range through a PCD franchise or contract with a manufacturer for an own-brand range. Confirm the requirements for your business activities with the relevant local authorities before you begin trading.",
    },
    {
      q: "How much investment does an MR need for a first order?",
      a: "The amount depends on the products, pack sizes and minimum quantities. Ask for an itemised quote, add delivery and setup costs, then budget for travel and the time between paying for stock and collecting payments.",
    },
    {
      q: "What should I do if I have no sales history?",
      a: "Start with one area. Ask stockists about monthly demand by pack size, compare their estimates with the quoted minimum order and check whether you can reorder before stock runs out.",
    },
  ],
  "start-your-pharma-business": [
    {
      q: "How do I start my own pharma company in India?",
      a: "Decide who you will sell to, choose between PCD franchise and your own brand, confirm licensing and tax requirements for your firm, then pick a starting product list. SRL Global manufactures, tests, packs and dispatches the medicines, so you can focus on building your market.",
    },
    {
      q: "Do I need a factory to start a pharma business?",
      a: "No. With PCD franchise or third-party manufacturing you use our factory. We manufacture, test and pack the medicines under our brands or yours, and dispatch them with batch documents. You focus on doctors, chemists and sales, without investing in a plant of your own.",
    },
    {
      q: "Can I start with only a few products?",
      a: "Yes. Most partners begin with a few fast-moving products their customers already ask for, then add more as the business grows. Share the products you have in mind on WhatsApp and our team will suggest a sensible starting list from our range of 2,000+ formulations.",
    },
  ],
  "pcd-pharma-franchise": [
    {
      q: "How can I check PCD franchise availability and monopoly rights in my district?",
      a: "Send SRL Global your state, district, target towns and product list. Ask for written confirmation of availability, exclusivity, duration and any order targets before committing. A location page alone does not guarantee territory rights.",
    },
    {
      q: "What is the minimum investment for a PCD franchise?",
      a: "Request a quote for your shortlist to calculate the opening order. Ask about minimum quantities, freight, payment terms and repeat orders. Include local selling costs and a reserve for stock replenishment in your budget.",
    },
    {
      q: "What is a PCD pharma franchise?",
      a: "PCD stands for Propaganda Cum Distribution. A PCD franchise partner markets a pharma company's products in their own area, to doctors, chemists and hospitals, while the company manufactures and supplies the products. With SRL Global, we make, test, pack and dispatch; you build the market.",
    },
    {
      q: "Which products can I take for PCD franchise?",
      a: "You can choose from 2,000+ formulations across 22 therapeutic categories, including antibiotics, pain relief, gastro, cough and cold, cardiac, diabetes, vitamins and joint care. Search the full list on our products page and add items to one WhatsApp enquiry for prices.",
    },
    {
      q: "Do you supply PCD partners outside Uttar Pradesh?",
      a: "Yes. We dispatch across India with safe packing, an invoice and batch documents for every order. Tell us your state and district on WhatsApp, and our team will share the product list, prices and terms for your area.",
    },
  ],
  "third-party-manufacturing": [
    {
      q: "What is the minimum order quantity for third-party pharma manufacturing?",
      a: "SRL Global confirms the minimum order quantity (MOQ) for each product on enquiry. Share the formulation, strength, dosage form and pack size. Ask for the minimum in both individual units and finished packs so you can compare quotes.",
    },
    {
      q: "How long does it take to manufacture medicines under my brand?",
      a: "Request a product-specific dispatch estimate. Confirm when the timeline starts, how long artwork approval, production and testing will take, and whether the estimate includes delivery to your city.",
    },
    {
      q: "What is third-party pharma manufacturing?",
      a: "Third-party manufacturing means a pharma company makes medicines that are sold under your brand name. You choose the products and approve the pack; SRL Global manufactures them in our facility, tests every batch and delivers them ready to sell, with a Certificate of Analysis.",
    },
    {
      q: "Can you manufacture my own composition?",
      a: "Share the composition for a feasibility check or choose from our catalogue. Our team will confirm what is possible, share samples and pricing for your approval, and then manufacture to the agreed specifications with full batch documentation.",
    },
    {
      q: "What documents do I get with each batch?",
      a: "Every batch comes with a Certificate of Analysis, agreed raw material and product specifications, and complete batch manufacturing records for traceability. We also provide documents to support your licences and product registrations.",
    },
  ],
  "your-brand-packaging": [
    {
      q: "Can you design the carton for my brand?",
      a: "Yes. Share your brand name and logo, or ask us to help with the artwork. We prepare the carton and label artwork for your approval, and you approve a printed sample before production begins, so you see exactly how your brand will look on the shelf.",
    },
    {
      q: "Which packing types are available?",
      a: "Tablets and capsules in Alu-Alu packs, blister packs or strips; syrups and suspensions in PET or glass bottles; respules in foil pouches; oral sprays; softgels and sachets. Every product goes into a printed mono carton, with shipper cartons for safe transport.",
    },
  ],
  "for-doctors": [
    {
      q: "Can a doctor launch their own brand of medicines?",
      a: "Yes. Doctors and clinics can launch their own brand with SRL Global through third-party manufacturing. You choose the products and the brand name, approve the pack and samples, and we manufacture and test every batch and supply it with a Certificate of Analysis.",
    },
  ],
  "for-hospitals": [
    {
      q: "Can a hospital have its own brand of medicines?",
      a: "Yes. Hospitals and nursing homes can stock their in-house pharmacy with medicines under the hospital's own brand name. SRL Global manufactures and tests every batch, and supplies it with a Certificate of Analysis and batch records for your files.",
    },
  ],
  "for-medical-stores": [
    {
      q: "Can a medical store sell its own brand of medicines?",
      a: "Yes. Medical stores, chemists and pharmacy chains can launch their own brand with SRL Global. Start with the fast-moving products your customers buy every day; we manufacture, test and pack them with world-class packing under the brand name you choose.",
    },
  ],
  "for-distributors": [
    {
      q: "Can distributors take PCD franchise and launch their own brands?",
      a: "Yes. Distributors and pharma marketing companies can market our franchise range in their area, launch their own brands through third-party manufacturing, or do both. Every order is tested, packed and dispatched across India with batch documents.",
    },
  ],
};
