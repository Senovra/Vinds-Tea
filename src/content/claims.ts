export type Status = "confirmed" | "pending";

// SOURCE: Senovra project brief (client conversation, Dec 2026): Vinds owns tea
// factories in Sri Lanka and does wholesale and export. TODO: written confirmation from Danidu.
export const activities: { label: string; status: Status }[] = [
  { label: "Manufacturer", status: "confirmed" },
  { label: "Wholesaler", status: "confirmed" },
  { label: "Exporter", status: "confirmed" },
];

// SOURCE: address supplied by Senovra as the Vinds Tea location.
// role stays "pending" until the client confirms whether this is the head office.
export const location = {
  address: "144/6, 15th Lane, Edirisinghe Rd, Nugegoda, Sri Lanka",
  status: "confirmed" as Status,
  role: "pending" as Status,
};

export const locationLabel = location.role === "confirmed" ? "Head office" : "Address";

export const confirmedActivities = () =>
  activities.filter((a) => a.status === "confirmed").map((a) => a.label);