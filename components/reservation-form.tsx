"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";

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
  reservationSchema,
  type ReservationValues,
  mealTimes,
  timeSlotsByMeal,
  occasions,
  partySizes,
} from "@/lib/validations";

export function ReservationForm() {
  const [submitted, setSubmitted] = useState<ReservationValues | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      timeSlot: "",
      specialRequests: "",
    },
  });

  const mealTime = watch("mealTime");
  const availableSlots = mealTime ? timeSlotsByMeal[mealTime] : [];

  const onSubmit = async (values: ReservationValues) => {
    // TODO: connect to backend
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitted(values);
  };

  if (submitted) {
    return (
      <Card className="bg-white">
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-jade">
            <CheckCircle2 className="size-6" />
            <h2 className="font-heading text-xl">
              Reservation request received
            </h2>
          </div>
          <p className="text-sm text-espresso/80">
            Our team will confirm shortly. Here&apos;s what you submitted:
          </p>
          <dl className="grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-muted-foreground">Name</dt>
            <dd>{submitted.fullName}</dd>
            <dt className="text-muted-foreground">Phone</dt>
            <dd>{submitted.phone}</dd>
            <dt className="text-muted-foreground">Email</dt>
            <dd>{submitted.email}</dd>
            <dt className="text-muted-foreground">Date</dt>
            <dd>{format(submitted.date, "PPP")}</dd>
            <dt className="text-muted-foreground">Meal</dt>
            <dd>
              {submitted.mealTime} · {submitted.timeSlot}
            </dd>
            <dt className="text-muted-foreground">Party size</dt>
            <dd>{submitted.partySize}</dd>
            {submitted.occasion && (
              <>
                <dt className="text-muted-foreground">Occasion</dt>
                <dd>{submitted.occasion}</dd>
              </>
            )}
            {submitted.specialRequests && (
              <>
                <dt className="text-muted-foreground">Requests</dt>
                <dd>{submitted.specialRequests}</dd>
              </>
            )}
          </dl>
          {submitted.partySize === "10+" && (
            <p className="rounded-md bg-secondary p-3 text-sm text-espresso/80">
              For groups of 10 or more, our team will contact you directly to
              finalise the details.
            </p>
          )}
        </CardContent>
      </Card>
    );
  }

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

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel>Date</FieldLabel>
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
                <FieldLabel htmlFor="partySize">Party size</FieldLabel>
                <Controller
                  control={control}
                  name="partySize"
                  render={({ field }) => (
                    <Select value={field.value ?? ""} onValueChange={field.onChange}>
                      <SelectTrigger id="partySize" className="w-full">
                        <SelectValue placeholder="Select party size" />
                      </SelectTrigger>
                      <SelectContent>
                        {partySizes.map((size) => (
                          <SelectItem key={size} value={size}>
                            {size} {size === "10+" ? "— we'll contact you" : "guests"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError errors={[errors.partySize]} />
              </Field>
            </div>

            <Field>
              <FieldLabel>Meal time</FieldLabel>
              <Controller
                control={control}
                name="mealTime"
                render={({ field }) => (
                  <RadioGroup
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                  >
                    {mealTimes.map((meal) => (
                      <label
                        key={meal}
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm has-data-checked:border-jade has-data-checked:bg-jade/5"
                      >
                        <RadioGroupItem value={meal} disabled={meal === "Breakfast"} />
                        {meal}
                      </label>
                    ))}
                  </RadioGroup>
                )}
              />
              <FieldError errors={[errors.mealTime]} />
            </Field>

            <Field>
              <FieldLabel htmlFor="timeSlot">Preferred time slot</FieldLabel>
              <Controller
                control={control}
                name="timeSlot"
                render={({ field }) => (
                  <Select
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    disabled={!mealTime}
                  >
                    <SelectTrigger id="timeSlot" className="w-full">
                      <SelectValue
                        placeholder={
                          mealTime ? "Select a time" : "Select a meal time first"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSlots.map((slot) => (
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

            <Field>
              <FieldLabel htmlFor="occasion">Occasion (optional)</FieldLabel>
              <Controller
                control={control}
                name="occasion"
                render={({ field }) => (
                  <Select value={field.value ?? ""} onValueChange={field.onChange}>
                    <SelectTrigger id="occasion" className="w-full">
                      <SelectValue placeholder="Select an occasion" />
                    </SelectTrigger>
                    <SelectContent>
                      {occasions.map((occasion) => (
                        <SelectItem key={occasion} value={occasion}>
                          {occasion}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="specialRequests">
                Special requests (optional)
              </FieldLabel>
              <Textarea
                id="specialRequests"
                placeholder="Dietary notes, spice-level preference, etc."
                {...register("specialRequests")}
              />
            </Field>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-jade text-cream hover:bg-jade-dark"
            >
              {isSubmitting ? "Submitting..." : "Request Reservation"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
