import { z } from "zod";

export const mealTimes = ["Breakfast", "Lunch", "Afternoon Tea", "Dinner"] as const;

export const timeSlotsByMeal: Record<(typeof mealTimes)[number], string[]> = {
  Breakfast: [],
  Lunch: ["11:30 am", "12:00 pm", "12:30 pm", "1:00 pm", "1:30 pm", "2:00 pm"],
  "Afternoon Tea": ["2:30 pm", "3:00 pm", "3:30 pm", "4:00 pm", "4:30 pm"],
  Dinner: ["6:00 pm", "6:30 pm", "7:00 pm", "7:30 pm", "8:00 pm", "8:30 pm", "9:00 pm"],
};

export const occasions = [
  "Family Gathering",
  "Birthday",
  "Casual",
  "Business",
  "Other",
] as const;

export const partySizes = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"] as const;

export const reservationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  date: z.date({ error: "Please select a date" }),
  mealTime: z.enum(mealTimes, { error: "Please select a meal time" }),
  timeSlot: z.string().min(1, "Please select a time slot"),
  partySize: z.enum(partySizes, { error: "Please select a party size" }),
  occasion: z.enum(occasions).optional(),
  specialRequests: z.string().optional(),
});

export type ReservationValues = z.infer<typeof reservationSchema>;

export const fulfillmentTypes = ["Pickup", "Delivery"] as const;
export const paymentMethods = ["Pay at counter", "Card on file"] as const;

export const checkoutTimeSlots = [
  "11:30 am",
  "12:00 pm",
  "12:30 pm",
  "1:00 pm",
  "1:30 pm",
  "2:00 pm",
  "6:00 pm",
  "6:30 pm",
  "7:00 pm",
  "7:30 pm",
  "8:00 pm",
  "8:30 pm",
];

export const checkoutSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name"),
    phone: z.string().min(7, "Please enter a valid phone number"),
    email: z.string().email("Please enter a valid email"),
    fulfillment: z.enum(fulfillmentTypes),
    street: z.string().optional(),
    unit: z.string().optional(),
    city: z.string().optional(),
    postcode: z.string().optional(),
    date: z.date({ error: "Please select a date" }),
    timeSlot: z.string().min(1, "Please select a time slot"),
    instructions: z.string().optional(),
    paymentMethod: z.enum(paymentMethods),
  })
  .superRefine((data, ctx) => {
    if (data.fulfillment === "Delivery") {
      if (!data.street) {
        ctx.addIssue({
          code: "custom",
          message: "Street address is required for delivery",
          path: ["street"],
        });
      }
      if (!data.city) {
        ctx.addIssue({
          code: "custom",
          message: "City is required for delivery",
          path: ["city"],
        });
      }
      if (!data.postcode) {
        ctx.addIssue({
          code: "custom",
          message: "Postcode is required for delivery",
          path: ["postcode"],
        });
      }
    }
  });

export type CheckoutValues = z.infer<typeof checkoutSchema>;
