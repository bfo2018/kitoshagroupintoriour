import { redirect } from "next/navigation";

/** Alias used by hero price tags → hotel category catalogue. */
export default function HotelRoomAliasPage() {
  redirect("/category/hotel-rooms");
}
