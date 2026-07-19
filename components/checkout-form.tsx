"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import {
  checkoutSchema,
  type CheckoutValues,
  fulfillmentTypes,
  paymentMethods,
  checkoutTimeSlots,
} from "@/lib/validations";

export function CheckoutForm({
  onSuccess,
}: {
  onSuccess: (values: CheckoutValues) => void;
}) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      fulfillment: "Pickup",
      street: "",
      unit: "",
      city: "",
      postcode: "",
      timeSlot: "",
      instructions: "",
      paymentMethod: "Pay at counter",
    },
  });

  const fulfillment = watch("fulfillment");

  const onSubmit = async (values: CheckoutValues) => {
    // TODO: connect to backend
    await new Promise((resolve) => setTimeout(resolve, 500));
    onSuccess(values);
  };

  return (
    <Card className="bg-white">
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="fullName">Full name</FieldLabel>
              <Input id="fullName" {...register("fullName")} />
              <FieldError errors={[errors.fullName]} />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                <Input id="phone" type="tel" {...register("phone")} />
                <FieldError errors={[errors.phone]} />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" type="email" {...register("email")} />
                <FieldError errors={[errors.email]} />
              </Field>
            </div>

            <Field>
              <FieldLabel>Fulfillment</FieldLabel>
              <Controller
                control={control}
                name="fulfillment"
                render={({ field }) => (
                  <RadioGroup
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    className="grid grid-cols-2 gap-3"
                  >
                    {fulfillmentTypes.map((type) => (
                      <label
                        key={type}
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm has-data-checked:border-jade has-data-checked:bg-jade/5"
                      >
                        <RadioGroupItem value={type} />
                        {type}
                      </label>
                    ))}
                  </RadioGroup>
                )}
              />
            </Field>

            {fulfillment === "Delivery" && (
              <div className="grid gap-5 rounded-lg bg-secondary/60 p-4 sm:grid-cols-2">
                <Field className="sm:col-span-2">
                  <FieldLabel htmlFor="street">Street address</FieldLabel>
                  <Input id="street" {...register("street")} />
                  <FieldError errors={[errors.street]} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="unit">Unit (optional)</FieldLabel>
                  <Input id="unit" {...register("unit")} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="city">City</FieldLabel>
                  <Input id="city" {...register("city")} />
                  <FieldError errors={[errors.city]} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="postcode">Postcode</FieldLabel>
                  <Input id="postcode" {...register("postcode")} />
                  <FieldError errors={[errors.postcode]} />
                </Field>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel>Preferred date</FieldLabel>
                <Controller
                  control={control}
                  name="date"
                  render={({ field }) => (
                    <Popover>
                      <PopoverTrigger
                        render={
                          <Button
                            variant="outline"
                            className="w-full justify-start font-normal"
                          />
                        }
                      >
                        <CalendarIcon className="size-4" />
                        {field.value ? format(field.value, "PPP") : "Select a date"}
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={{ before: new Date() }}
                        />
                      </PopoverContent>
                    </Popover>
                  )}
                />
                <FieldError errors={[errors.date]} />
              </Field>

              <Field>
                <FieldLabel htmlFor="timeSlot">Preferred time</FieldLabel>
                <Controller
                  control={control}
                  name="timeSlot"
                  render={({ field }) => (
                    <Select value={field.value ?? ""} onValueChange={field.onChange}>
                      <SelectTrigger id="timeSlot" className="w-full">
                        <SelectValue placeholder="Select a time" />
                      </SelectTrigger>
                      <SelectContent>
                        {checkoutTimeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError errors={[errors.timeSlot]} />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="instructions">
                Special instructions (optional)
              </FieldLabel>
              <Textarea id="instructions" {...register("instructions")} />
            </Field>

            <Field>
              <FieldLabel>Payment method</FieldLabel>
              <Controller
                control={control}
                name="paymentMethod"
                render={({ field }) => (
                  <RadioGroup
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    className="grid grid-cols-2 gap-3"
                  >
                    {paymentMethods.map((method) => (
                      <label
                        key={method}
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm has-data-checked:border-jade has-data-checked:bg-jade/5"
                      >
                        <RadioGroupItem value={method} />
                        {method}
                      </label>
                    ))}
                  </RadioGroup>
                )}
              />
              {/* TODO: integrate payment gateway */}
            </Field>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-jade text-cream hover:bg-jade-dark"
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
