import { Order, OrderItemSnapshot, Address } from "@/types";
import { products } from "./products";
import { shippingServices } from "./shipping";
import { demoCustomer, demoAddress } from "./customer";

function buildItemSnapshot(
  productId: string,
  colorIndex: number,
  preferredSize: string,
  quantity: number
): OrderItemSnapshot {
  const product = products.find((p) => p.id === productId) ?? products[0];
  const color = product.colors[colorIndex] ?? product.colors[0];
  const variant =
    product.variants.find(
      (v) => v.colorId === color.id && v.size === preferredSize
    ) ??
    product.variants.find((v) => v.colorId === color.id) ??
    product.variants[0];

  const matchedImage =
    product.images.find((img) => img.colorId === variant.colorId) ??
    product.images[0];

  return {
    productId: product.id,
    productName: product.name,
    variantId: variant.id,
    sku: variant.sku,
    size: variant.size,
    colorLabel: color.label,
    quantity,
    unitPrice: product.price,
    lineTotal: product.price * quantity,
    imageSrc: matchedImage?.src ?? "/images/fallback/product-fallback.svg",
  };
}

const internationalDemoAddress: Address = {
  id: "addr-demo-intl-01",
  label: "Singapore Studio",
  recipientName: "Demo Shopper",
  phone: "+65 9123 4567",
  street: "18 Robinson Road, #14-02",
  district: "Downtown Core",
  city: "Singapore",
  province: "Central Region",
  postalCode: "048547",
  country: "SG",
  notes: "Deliver to lobby concierge during business hours.",
};

// Pre-seeded realistic demo orders attached to demoCustomer (demo@example.com)
// Covers all primary lifecycle stages: delivered, shipped, processing, cancelled, pending_payment
export const seedOrders: Order[] = (() => {
  const expressShipping = shippingServices[0];
  const regularShipping = shippingServices[1] ?? shippingServices[0];
  const economyShipping = shippingServices[2] ?? shippingServices[0];

  // 1. Delivered Order (Domestic • Credit Card • Complete Tracking)
  const deliveredItems = [
    buildItemSnapshot("OW-01", 0, "L", 1),
    buildItemSnapshot("TS-03", 0, "M", 1),
  ];
  const deliveredSubtotal = deliveredItems.reduce((sum, i) => sum + i.lineTotal, 0);

  // 2. Shipped Order (International • PayPal • Active Courier Transit)
  const shippedItems = [
    buildItemSnapshot("HD-01", 1, "L", 1),
    buildItemSnapshot("AC-04", 0, "ONE", 1),
  ];
  const shippedSubtotal = shippedItems.reduce((sum, i) => sum + i.lineTotal, 0);

  // 3. Processing Order (Domestic • COD "Pay on delivery" • Preparing in Warehouse)
  const processingItems = [buildItemSnapshot("SH-01", 0, "M", 1)];
  const processingSubtotal = processingItems.reduce((sum, i) => sum + i.lineTotal, 0);

  // 4. Cancelled Order (Domestic • Bank Transfer • Refunded Simulation)
  const cancelledItems = [buildItemSnapshot("PN-01", 0, "34", 1)];
  const cancelledSubtotal = cancelledItems.reduce((sum, i) => sum + i.lineTotal, 0);

  // 5. Pending Payment Order (Domestic • QR Payment • Awaiting Simulation)
  const pendingItems = [
    buildItemSnapshot("TS-01", 1, "M", 1),
    buildItemSnapshot("AC-01", 0, "ONE", 1),
  ];
  const pendingSubtotal = pendingItems.reduce((sum, i) => sum + i.lineTotal, 0);

  return [
    {
      id: "seed-ord-processing",
      orderNumber: "FKO-261111-PR301",
      createdAt: "2026-11-11T04:15:00.000Z",
      ownerType: "account",
      customerId: demoCustomer.id,
      contactEmail: demoCustomer.email,
      items: processingItems,
      shippingAddress: { ...demoAddress },
      shippingService: { ...regularShipping },
      subtotal: processingSubtotal,
      shippingFee: regularShipping.fee,
      total: processingSubtotal + regularShipping.fee,
      paymentMethod: "cod",
      paymentStatus: "pending",
      status: "processing",
      stockDeducted: true,
      stockRestored: false,
      paymentAttempts: [],
      statusHistory: [
        { status: "pending_payment", at: "2026-11-11T04:15:00.000Z", note: "Order placed" },
        { status: "processing", at: "2026-11-11T04:15:05.000Z", note: "COD confirmed" },
      ],
      tracking: null,
      cancellation: null,
      isSeed: true,
    },
    {
      id: "seed-ord-shipped",
      orderNumber: "FKO-261109-SH204",
      createdAt: "2026-11-09T09:30:00.000Z",
      ownerType: "account",
      customerId: demoCustomer.id,
      contactEmail: demoCustomer.email,
      items: shippedItems,
      shippingAddress: { ...internationalDemoAddress },
      shippingService: { ...expressShipping },
      subtotal: shippedSubtotal,
      shippingFee: expressShipping.fee,
      total: shippedSubtotal + expressShipping.fee,
      paymentMethod: "paypal",
      paymentStatus: "paid",
      status: "shipped",
      stockDeducted: true,
      stockRestored: false,
      paymentAttempts: [
        {
          id: "seed-att-sh-01",
          at: "2026-11-09T09:32:00.000Z",
          result: "success",
          method: "paypal",
        },
      ],
      statusHistory: [
        { status: "pending_payment", at: "2026-11-09T09:30:00.000Z", note: "Order placed" },
        { status: "paid", at: "2026-11-09T09:32:00.000Z", note: "Payment successful" },
        { status: "processing", at: "2026-11-09T11:00:00.000Z", note: "Packed at FKO studio warehouse" },
        { status: "shipped", at: "2026-11-09T17:45:00.000Z", note: "Dispatched via FKO Demo Express" },
      ],
      tracking: {
        number: "FKO-TRK-7492018364",
        events: [
          {
            at: "2026-11-09T17:45:00.000Z",
            statusKey: "shipped",
            message: {
              id: "Paket telah diserahkan ke kurir demo di Jakarta Hub.",
              en: "Package handed over to demo courier at Jakarta Hub.",
            },
          },
          {
            at: "2026-11-10T06:20:00.000Z",
            statusKey: "in_transit",
            message: {
              id: "Paket telah berangkat menuju fasilitas transit internasional Singapura.",
              en: "Shipment departed origin hub toward Singapore international transit facility.",
            },
          },
          {
            at: "2026-11-11T02:10:00.000Z",
            statusKey: "arrived_hub",
            message: {
              id: "Paket tiba di pusat sortir tujuan dan sedang dijadwalkan untuk pengantaran.",
              en: "Arrived at destination sorting hub and scheduled for final courier dispatch.",
            },
          },
        ],
      },
      cancellation: null,
      isSeed: true,
    },
    {
      id: "seed-ord-delivered",
      orderNumber: "FKO-261105-DL108",
      createdAt: "2026-11-05T07:10:00.000Z",
      ownerType: "account",
      customerId: demoCustomer.id,
      contactEmail: demoCustomer.email,
      items: deliveredItems,
      shippingAddress: { ...demoAddress },
      shippingService: { ...regularShipping },
      subtotal: deliveredSubtotal,
      shippingFee: regularShipping.fee,
      total: deliveredSubtotal + regularShipping.fee,
      paymentMethod: "credit_card",
      paymentStatus: "paid",
      status: "delivered",
      stockDeducted: true,
      stockRestored: false,
      paymentAttempts: [
        {
          id: "seed-att-dl-01",
          at: "2026-11-05T07:11:00.000Z",
          result: "success",
          method: "credit_card",
        },
      ],
      statusHistory: [
        { status: "pending_payment", at: "2026-11-05T07:10:00.000Z", note: "Order placed" },
        { status: "paid", at: "2026-11-05T07:11:00.000Z", note: "Payment successful" },
        { status: "processing", at: "2026-11-05T10:30:00.000Z", note: "Quality checked and packed" },
        { status: "shipped", at: "2026-11-05T16:15:00.000Z", note: "Dispatched via courier" },
        { status: "delivered", at: "2026-11-07T08:40:00.000Z", note: "Delivered to recipient" },
      ],
      tracking: {
        number: "FKO-TRK-8824109531",
        events: [
          {
            at: "2026-11-05T16:15:00.000Z",
            statusKey: "shipped",
            message: {
              id: "Paket telah diserahkan ke kurir demo.",
              en: "Package handed over to demo courier.",
            },
          },
          {
            at: "2026-11-06T09:05:00.000Z",
            statusKey: "out_for_delivery",
            message: {
              id: "Kurir sedang mengantarkan paket menuju Kebayoran Baru, Jakarta Selatan.",
              en: "Courier is out for delivery to Kebayoran Baru, Jakarta Selatan.",
            },
          },
          {
            at: "2026-11-07T08:40:00.000Z",
            statusKey: "delivered",
            message: {
              id: "Paket telah diterima di alamat tujuan oleh penerima.",
              en: "Package delivered and signed for at the destination address.",
            },
          },
        ],
      },
      cancellation: null,
      isSeed: true,
    },
    {
      id: "seed-ord-cancelled",
      orderNumber: "FKO-261108-CN092",
      createdAt: "2026-11-08T13:20:00.000Z",
      ownerType: "account",
      customerId: demoCustomer.id,
      contactEmail: demoCustomer.email,
      items: cancelledItems,
      shippingAddress: { ...demoAddress },
      shippingService: { ...economyShipping },
      subtotal: cancelledSubtotal,
      shippingFee: economyShipping.fee,
      total: cancelledSubtotal + economyShipping.fee,
      paymentMethod: "bank_transfer",
      paymentStatus: "refunded",
      status: "cancelled",
      stockDeducted: true,
      stockRestored: true,
      paymentAttempts: [
        {
          id: "seed-att-cn-01",
          at: "2026-11-08T13:25:00.000Z",
          result: "success",
          method: "bank_transfer",
        },
      ],
      statusHistory: [
        { status: "pending_payment", at: "2026-11-08T13:20:00.000Z", note: "Order placed" },
        { status: "paid", at: "2026-11-08T13:25:00.000Z", note: "Payment successful" },
        { status: "cancelled", at: "2026-11-08T14:05:00.000Z", note: "Requested size change before dispatch" },
      ],
      tracking: null,
      cancellation: {
        at: "2026-11-08T14:05:00.000Z",
        reason: "Changed waist size preference before packing",
        fromStatus: "paid",
      },
      isSeed: true,
    },
    {
      id: "seed-ord-pending",
      orderNumber: "FKO-261111-PN415",
      createdAt: "2026-11-11T06:05:00.000Z",
      ownerType: "account",
      customerId: demoCustomer.id,
      contactEmail: demoCustomer.email,
      items: pendingItems,
      shippingAddress: { ...demoAddress },
      shippingService: { ...regularShipping },
      subtotal: pendingSubtotal,
      shippingFee: regularShipping.fee,
      total: pendingSubtotal + regularShipping.fee,
      paymentMethod: "qr",
      paymentStatus: "pending",
      status: "pending_payment",
      stockDeducted: false,
      stockRestored: false,
      paymentAttempts: [],
      statusHistory: [
        { status: "pending_payment", at: "2026-11-11T06:05:00.000Z", note: "Order placed" },
      ],
      tracking: null,
      cancellation: null,
      isSeed: true,
    },
  ];
})();

