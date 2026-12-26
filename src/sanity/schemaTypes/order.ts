import { defineType } from "sanity"

export const order = defineType({
    name: "order",
    title: "Order",
    type: "document",
    fields: [
        {
            name: "status",
            type: "string",
            title: "Status",
            options: { list: ["pending", "paid", "shipped", "delivered", "cancelled"] },
        },
        { name: "total", type: "number", title: "Total", readOnly: true },
        { name: "paymentMethod", type: "string", title: "Payment Method", readOnly: true },
        { name: "userId", type: "string", title: "User ID", readOnly: true },
        {
            name: "billing",
            type: "object",
            title: "Billing Details",
            readOnly: true,
            fields: [
                "firstName", "lastName", "companyName", "country", "streetAddress", "city",
                "province", "zipCode", "phone", "email", "additionalInfo",
            ].map((name) => ({ name, type: "string" })),
        },
        {
            name: "items",
            type: "array",
            title: "Items",
            readOnly: true,
            of: [{
                type: "object",
                fields: [
                    { name: "title", type: "string" },
                    { name: "productId", type: "string" },
                    { name: "price", type: "number" },
                    { name: "qty", type: "number" },
                ],
            }],
        },
    ],
    preview: { select: { title: "billing.email", subtitle: "status" } },
})
