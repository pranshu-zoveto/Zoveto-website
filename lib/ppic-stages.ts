/** The nine PPIC stages shown on the website (homepage strip, /ppic-software tracker). Sample details only. */
export const PPIC_STAGES = [
  { name: "Planning", detail: "RM and PM checked against the order BOM" },
  { name: "Purchase", detail: "2 shortages raised as purchase orders" },
  { name: "Procurement", detail: "Receipt matched to PO and documents" },
  { name: "Material testing", detail: "QC passed on 14 inputs" },
  { name: "Production", detail: "Pilot + 3 bulk batches, each with its BOM" },
  { name: "Filling", detail: "11,940 of 12,000 units filled" },
  { name: "Packaging", detail: "Cartons and labels posted from stock" },
  { name: "Finished goods", detail: "Batch no., Mfg/Exp, MRP and CoA ready" },
  { name: "Dispatch", detail: "Dispatched with GST invoice" },
] as const;
